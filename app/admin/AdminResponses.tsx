"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";

type AdminResponse = {
  id: number;
  name: string;
  email: string;
  accommodationNeeded: "igen" | "nem";
  guests: number;
  notes: string | null;
  createdAt: string;
};

type ViewState = "checking" | "login" | "ready" | "error";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("hu-HU", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function toCsvValue(value: string | number | null) {
  const normalized = value == null ? "" : String(value);
  return `"${normalized.replaceAll('"', '""')}"`;
}

export default function AdminResponses() {
  const [viewState, setViewState] = useState<ViewState>("checking");
  const [password, setPassword] = useState("");
  const [responses, setResponses] = useState<AdminResponse[]>([]);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const summary = useMemo(() => {
    return responses.reduce(
      (current, response) => {
        current.total += 1;
        if (response.accommodationNeeded === "igen") {
          current.yes += 1;
          current.guests += response.guests;
        } else {
          current.no += 1;
        }

        return current;
      },
      { total: 0, yes: 0, no: 0, guests: 0 }
    );
  }, [responses]);

  const loadResponses = useCallback(async () => {
    setMessage("");

    try {
      const response = await fetch("/api/admin/responses", {
        cache: "no-store",
      });

      if (response.status === 401) {
        setViewState("login");
        setResponses([]);
        return;
      }

      const result = (await response.json()) as {
        responses?: AdminResponse[];
        error?: string;
      };

      if (!response.ok) {
        throw new Error(result.error ?? "Nem sikerült betölteni a válaszokat.");
      }

      setResponses(result.responses ?? []);
      setViewState("ready");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Nem sikerült betölteni a válaszokat."
      );
      setViewState("error");
    }
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => void loadResponses(), 0);
    return () => window.clearTimeout(timeoutId);
  }, [loadResponses]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error ?? "Nem sikerült belépni.");
      }

      setPassword("");
      await loadResponses();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Nem sikerült belépni.");
      setViewState("login");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setResponses([]);
    setViewState("login");
  }

  function downloadCsv() {
    const rows = [
      [
        "Beküldés ideje",
        "Név",
        "Email",
        "Szállásigény",
        "Hány fő",
        "Megjegyzés",
      ],
      ...responses.map((response) => [
        formatDate(response.createdAt),
        response.name,
        response.email,
        response.accommodationNeeded === "igen" ? "Igen" : "Nem",
        response.accommodationNeeded === "igen" ? response.guests : 0,
        response.notes ?? "",
      ]),
    ];
    const csv = rows
      .map((row) => row.map((value) => toCsvValue(value)).join(";"))
      .join("\n");
    const blob = new Blob([`\uFEFF${csv}`], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "szallas-visszajelzesek.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  if (viewState === "checking") {
    return (
      <div className="admin-panel">
        <p className="admin-muted">Válaszok betöltése...</p>
      </div>
    );
  }

  if (viewState === "login") {
    return (
      <form className="admin-panel admin-login" onSubmit={handleLogin}>
        <label>
          <span>Admin jelszó</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Belépés..." : "Belépés"}
        </button>
        {message ? <p className="admin-message admin-error">{message}</p> : null}
      </form>
    );
  }

  return (
    <div className="admin-panel admin-responses">
      <div className="admin-toolbar">
        <div>
          <h2>Szállás-visszajelzések</h2>
          <p className="admin-muted">
            Összesen {summary.total} válasz, ebből {summary.yes} igen és{" "}
            {summary.no} nem.
          </p>
        </div>
        <div className="admin-actions">
          <button type="button" onClick={loadResponses}>
            Frissítés
          </button>
          <button
            type="button"
            onClick={downloadCsv}
            disabled={responses.length === 0}
          >
            CSV letöltése
          </button>
          <button type="button" onClick={handleLogout}>
            Kilépés
          </button>
        </div>
      </div>

      <div className="admin-stats" aria-label="Összesítés">
        <div>
          <span>Válasz</span>
          <strong>{summary.total}</strong>
        </div>
        <div>
          <span>Szállást kér</span>
          <strong>{summary.yes}</strong>
        </div>
        <div>
          <span>Vendégek</span>
          <strong>{summary.guests}</strong>
        </div>
      </div>

      {message ? <p className="admin-message admin-error">{message}</p> : null}

      {responses.length === 0 ? (
        <p className="admin-empty">Még nincs beküldött válasz.</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Beküldve</th>
                <th>Név</th>
                <th>Email</th>
                <th>Szállás</th>
                <th>Fő</th>
                <th>Megjegyzés</th>
              </tr>
            </thead>
            <tbody>
              {responses.map((response) => (
                <tr key={response.id}>
                  <td>{formatDate(response.createdAt)}</td>
                  <td>{response.name}</td>
                  <td>{response.email || "-"}</td>
                  <td>
                    <span
                      className={`admin-badge ${
                        response.accommodationNeeded === "igen"
                          ? "admin-badge-yes"
                          : "admin-badge-no"
                      }`}
                    >
                      {response.accommodationNeeded === "igen" ? "Igen" : "Nem"}
                    </span>
                  </td>
                  <td>
                    {response.accommodationNeeded === "igen"
                      ? response.guests
                      : "-"}
                  </td>
                  <td>{response.notes || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

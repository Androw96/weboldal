"use client";

import { FormEvent, useState } from "react";

type SubmitState = "idle" | "submitting" | "success" | "error";
type AccommodationAnswer = "igen" | "nem";

export default function AccommodationForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");
  const [accommodationAnswer, setAccommodationAnswer] =
    useState<AccommodationAnswer>("igen");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      accommodationNeeded: accommodationAnswer,
      guests:
        accommodationAnswer === "igen"
          ? Number(formData.get("guests") ?? 1)
          : 0,
      notes: String(formData.get("notes") ?? "").trim(),
    };

    try {
      const response = await fetch("/api/accommodation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        throw new Error(result.error ?? "Nem sikerült elküldeni a választ.");
      }

      setSubmitState("success");
      setMessage(result.message ?? "Köszönjük, megkaptuk a visszajelzést.");
      form.reset();
      setAccommodationAnswer("igen");
    } catch (error) {
      setSubmitState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Nem sikerült elküldeni a választ."
      );
    }
  }

  return (
    <form className="accommodation-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label>
          <span>
            Név <sup className="required-star" aria-label="kötelező">*</sup>
          </span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" />
        </label>
      </div>

      <fieldset>
        <legend>Szállásigény</legend>
        <div className="choice-grid">
          <label>
            <input
              name="accommodationNeeded"
              type="radio"
              value="igen"
              checked={accommodationAnswer === "igen"}
              onChange={() => setAccommodationAnswer("igen")}
            />
            <span>Igen</span>
          </label>
          <label>
            <input
              name="accommodationNeeded"
              type="radio"
              value="nem"
              checked={accommodationAnswer === "nem"}
              onChange={() => setAccommodationAnswer("nem")}
            />
            <span>Nem</span>
          </label>
        </div>
      </fieldset>

      <div className="field-row field-row-small">
        <label>
          <span>Hány fő?</span>
          <input
            name="guests"
            type="number"
            min="1"
            max="8"
            defaultValue="2"
            disabled={accommodationAnswer === "nem"}
            required={accommodationAnswer === "igen"}
          />
        </label>
      </div>

      <label>
        <span>Megjegyzés</span>
        <textarea
          name="notes"
          rows={4}
          placeholder="Érkezés, akadálymentesség..."
        />
      </label>

      <button type="submit" disabled={submitState === "submitting"}>
        {submitState === "submitting" ? "Küldés..." : "Válasz küldése"}
      </button>

      {message ? (
        <p className={`form-message form-message-${submitState}`}>{message}</p>
      ) : null}
    </form>
  );
}

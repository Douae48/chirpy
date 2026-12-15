import type { FormEvent } from "react";

export function UncontrolledForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    console.log(String(data.get("content") ?? ""));
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Contenu <input name="content" /></label>
      <button type="submit">OK</button>
    </form>
  );
}

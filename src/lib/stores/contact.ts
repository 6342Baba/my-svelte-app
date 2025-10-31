import { writable } from "svelte/store";

export type ContactStatus = "idle" | "submitting" | "success" | "error";

export interface ContactState {
  status: ContactStatus;
  error?: string | null;
  lastSubmittedAt?: number;
}

export const contactState = writable<ContactState>({
  status: "idle",
  error: null,
  lastSubmittedAt: undefined
});



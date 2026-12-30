import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BackupCard } from "../../lib/backup/BackupCard.tsx";
import { createDBOpener } from "../../lib/db/open.ts";

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

describe("BackupCard", () => {
  it("names the file after the local day, also shortly after midnight", async () => {
    vi.stubEnv("TZ", "Europe/Berlin");
    vi.useFakeTimers({ toFake: ["Date"], now: new Date("2027-01-01T23:30:00Z") });
    URL.createObjectURL = () => "blob:test";
    URL.revokeObjectURL = () => {};
    const names: string[] = [];
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      names.push(this.download);
    });
    const getDB = createDBOpener({
      name: "backup-card",
      version: 1,
      upgrade: (db) => void db.createObjectStore("items"),
    });

    render(<BackupCard getDB={getDB} />);
    await userEvent.click(screen.getByRole("button", { name: "Sicherung exportieren" }));
    await screen.findByText("Sicherung gespeichert.");
    expect(names).toEqual(["backup-card-sicherung-2027-01-02.json"]);
  });
});

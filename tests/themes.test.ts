import { beforeEach, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import worker from "../worker";
import { contentOf, type EditorCalendar } from "../shared/calendar";
import { calendarThemeIds } from "../shared/themes";

const request = (path: string, method = "GET", body?: unknown) =>
  worker.fetch(
    new Request(`http://localhost:8787${path}`, {
      method,
      headers: {
        Origin: "http://localhost:8787",
        "Content-Type": "application/json",
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    }),
    env,
  );

beforeEach(async () => {
  await env.DB.prepare("DELETE FROM calendars").run();
});

it("persists all three themes, shares edits, defaults legacy input and rejects invalid themes", async () => {
  const legacy = await request("/api/calendars", "POST", {
    title: "Existing style",
  });
  expect(
    ((await legacy.json()) as { calendar: EditorCalendar }).calendar.theme,
  ).toBe("daylight");
  for (const theme of calendarThemeIds) {
    const created = await request("/api/calendars", "POST", {
      title: "Themed calendar",
      theme,
    });
    expect(created.status).toBe(201);
    const { calendar, editToken } = (await created.json()) as {
      calendar: EditorCalendar;
      editToken: string;
    };
    expect(calendar.theme).toBe(theme);
    const publicPath = `/api/share/${calendar.shareToken}`;
    expect(
      (
        (await (await request(publicPath)).json()) as {
          calendar: EditorCalendar;
        }
      ).calendar.theme,
    ).toBe(theme);
    const content = {
      ...contentOf(calendar),
      theme: theme === "rose" ? "coastal" : "rose",
    };
    const path = `/api/edit/${editToken}`;
    expect((await request(path, "PUT", { content, revision: 1 })).status).toBe(
      200,
    );
    expect(
      ((await (await request(path)).json()) as { calendar: EditorCalendar })
        .calendar.theme,
    ).toBe(content.theme);
    expect(
      (
        (await (await request(publicPath)).json()) as {
          calendar: EditorCalendar;
        }
      ).calendar.theme,
    ).toBe(content.theme);
    expect(
      (
        await request(path, "PUT", {
          content: { ...content, theme },
          revision: 1,
        })
      ).status,
    ).toBe(409);
    expect(
      (
        await request(path, "PUT", {
          content: { ...content, theme: "unknown" },
          revision: 2,
        })
      ).status,
    ).toBe(400);
  }
  expect(
    (
      await request("/api/calendars", "POST", {
        title: "Invalid",
        theme: "unknown",
      })
    ).status,
  ).toBe(400);
});

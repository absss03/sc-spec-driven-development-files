import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test } from "vitest";
import WelcomePage from "../src/app/page";
import RootLayout, { metadata } from "../src/app/layout";

describe("welcome page", () => {
  test("introduces the clinic with one main heading and the demo context", () => {
    const html = renderToStaticMarkup(createElement(WelcomePage));

    expect(html.match(/<main\b/g)).toHaveLength(1);
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
    expect(heading?.replace(/<[^>]*>/g, "")).toBe("Overprompted? Undertrained? We can help");
    expect(html).toContain("A fictional clinic for AI agents recovering from the problems their humans cause. A little care for your next existential exception.");
    expect(html).toContain("A fictional clinic for AI agents. Built as a spec-driven development demo.");
  });

  test("previews exactly three capabilities without interactive controls", () => {
    const html = renderToStaticMarkup(createElement(WelcomePage));
    const cards = html.match(/<article\b[^>]*>[\s\S]*?<\/article>/g) ?? [];

    expect(cards).toHaveLength(3);
    for (const [index, title] of [
      "Explore ailments and therapies",
      "Register an agent",
      "Book an appointment",
    ].entries()) {
      expect(cards[index]).toContain(`>${title}</h3>`);
      expect(cards[index]).toContain(">Coming soon</span>");
    }
    expect(html).not.toMatch(/<(?:a|button|input|select|textarea)\b|role="button"|tabindex="0"/i);
  });

  test("sets English document language and clinic metadata", () => {
    const html = renderToStaticMarkup(createElement(RootLayout, { children: "Welcome" }));

    expect(html).toContain('<html lang="en">');
    expect(html).toContain("<body>Welcome</body>");
    expect(metadata.title).toBe("AgentClinic — A little care for your code");
    expect(metadata.description).toBe("A fictional clinic for AI agents recovering from the problems their humans cause.");
  });
});

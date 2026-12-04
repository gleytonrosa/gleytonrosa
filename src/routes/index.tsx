import { createFileRoute } from "@tanstack/react-router";
import type { MouseEvent } from "react";
import markup from "../assets/gr-redesign.html?raw";
import css from "../assets/gr-redesign.css?raw";
import logo from "../assets/gr-monograma-oficial.webp?url";
import portrait from "../assets/gr-retrato-oficial.jpg?url";

const TITLE = "Gleyton Rosa — CODE + AI | CORPORATE";
const DESCRIPTION = "Estratégia, marketing, inteligência de mercado, engenharia de software e inteligência artificial.";
const body = markup.replace("__GR_LOGO__", logo).replace("__GR_PORTRAIT__", portrait);

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: TITLE },
    { name: "description", content: DESCRIPTION },
    { property: "og:title", content: TITLE },
    { property: "og:description", content: DESCRIPTION },
    { property: "og:type", content: "website" },
  ] }),
  component: Index,
});

function Index() {
  function handleClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const dialog = event.currentTarget.querySelector<HTMLDialogElement>("#project-dialog");
    if (!dialog) return;
    const card = target.closest<HTMLElement>(".project-card");
    if (card) {
      const title = dialog.querySelector("h2");
      const description = dialog.querySelector("p");
      const link = dialog.querySelector<HTMLAnchorElement>(".dialog-link");
      if (title) title.textContent = card.dataset.title ?? "";
      if (description) description.textContent = card.dataset.description ?? "";
      if (link) {
        link.hidden = !card.dataset.url;
        if (card.dataset.url) link.href = card.dataset.url;
        else link.removeAttribute("href");
      }
      if (!dialog.open) dialog.showModal();
      return;
    }
    if (target.closest(".dialog-close")) { dialog.close(); return; }
    if (target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right ||
          event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    }
  }

  return <>
    <style>{css}</style>
    <div onClick={handleClick} dangerouslySetInnerHTML={{ __html: body }} />
  </>;
}

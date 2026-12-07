import type { CSSProperties } from "react";
import { CEO_BIO, CEO_MESSAGE, DIRECTOR_BIO } from "../../data/about";
import ceoImage from "../../assets/ORSU Lingaiah.jpeg";
import directorImage from "../../assets/DSVLN Murthy.jpeg";
import { LabelMono } from "../ui/LabelMono";

export function AboutContent() {
  return (
    <section
      className="py-[var(--section-default)] bg-[var(--surface-base)]"
      data-theme="light"
    >
      <div className="ac-container">
        <div
          className="ac-reveal"
          style={{ "--i": 0 } as CSSProperties}
        >
          <div className="mb-10 md:mb-12">
            <LabelMono>Leadership</LabelMono>
            <h2 className="text-[length:var(--fs-h2)] font-semibold tracking-[var(--tr-h2)] text-[var(--ink-1)]">
              ORSU Lingaiah
            </h2>
            <p className="mt-2 text-[length:var(--fs-sm)] text-[var(--ink-3)]">
              Chief Executive Officer
            </p>
          </div>

          <div className="grid items-start gap-8 md:grid-cols-12 md:gap-8 lg:gap-12">
            <div className="md:col-span-5">
              <p className="text-[length:var(--fs-base)] leading-[var(--lh-body)] text-[var(--ink-2)]">
                {CEO_MESSAGE}
              </p>
            </div>

            <figure className="md:col-span-3">
              <div className="relative overflow-hidden rounded-[var(--r-sm)] border border-[var(--line)] bg-[var(--surface-2)]">
                <div
                  aria-hidden
                  className="absolute -top-8 -right-8 size-24 rounded-full border border-[var(--accent-line)]"
                />
                <img
                  src={ceoImage}
                  alt="ORSU Lingaiah, Chief Executive Officer of Altees Technology Services"
                  className="relative aspect-[4/5] w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-3 font-[family-name:var(--font-jetbrains)] text-[length:var(--fs-xs)] leading-[var(--lh-tight)] text-[var(--ink-3)]">
                ORSU Lingaiah
                <br />
                Chief Executive Officer
              </figcaption>
            </figure>

            <div className="md:col-span-4">
              <p className="text-[length:var(--fs-base)] leading-[var(--lh-body)] text-[var(--ink-2)]">
                {CEO_BIO}
              </p>
            </div>
          </div>

          <div className="mt-[var(--section-tight)] border-t border-[var(--line)] pt-[var(--section-tight)]">
            <div className="mb-8">
              <h2 className="text-[length:var(--fs-h2)] font-semibold tracking-[var(--tr-h2)] text-[var(--ink-1)]">
                DSVLN Murthy
              </h2>
              <p className="mt-2 text-[length:var(--fs-sm)] text-[var(--ink-3)]">
                Director of Technology and Solutions
              </p>
            </div>

            <div className="grid items-start gap-8 md:grid-cols-12 md:gap-10 lg:gap-12">
              <figure className="md:col-span-4 lg:col-span-3">
                <div className="relative overflow-hidden rounded-[var(--r-sm)] border border-[var(--line)] bg-[var(--surface-2)]">
                  <div
                    aria-hidden
                    className="absolute -top-8 -right-8 size-24 rounded-full border border-[var(--accent-line)]"
                  />
                  <img
                    src={directorImage}
                    alt="DSVLN Murthy, Director of Technology and Solutions at Altees Technology Services"
                    className="relative aspect-[4/5] w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 font-[family-name:var(--font-jetbrains)] text-[length:var(--fs-xs)] leading-[var(--lh-tight)] text-[var(--ink-3)]">
                  DSVLN Murthy
                  <br />
                  Director of Technology and Solutions
                </figcaption>
              </figure>

              <div className="md:col-span-8 lg:col-span-7 lg:col-start-6">
                <p className="text-[length:var(--fs-base)] leading-[var(--lh-body)] text-[var(--ink-2)]">
                  {DIRECTOR_BIO}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

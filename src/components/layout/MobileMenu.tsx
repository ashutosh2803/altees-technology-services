import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone, X } from "lucide-react";
import logo from "../../assets/altees_technology_services_logo.jpeg";
import { NAV_ITEMS } from "../../data/navigation";
import { SITE } from "../../data/site";
import { Button } from "../ui/Button";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function MobileMenu({
  open,
  onClose,
  activeCategory,
  onCategoryChange,
}: MobileMenuProps) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  const activeItem =
    NAV_ITEMS.find((item) => item.label === activeCategory) ?? NAV_ITEMS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className={`fixed inset-0 z-[61] overflow-hidden bg-[var(--surface-base)] text-[var(--ink-1)] transition-[opacity,visibility] duration-[var(--dur-3)] ${
        open
          ? "visible opacity-100"
          : "invisible pointer-events-none opacity-0"
      }`}
    >
      <div className="flex h-full flex-col">
        <div className="shrink-0 border-b border-[var(--line)]">
          <div className="ac-container hidden h-[var(--header-utility-h)] items-center justify-end gap-6 border-b border-[var(--line-soft)] sm:flex">
            <a
              href={SITE.phoneHref}
              className="group flex items-center gap-2 text-[length:var(--fs-xs)] tracking-[0.04em] whitespace-nowrap text-[var(--ink-2)] transition-colors hover:text-[var(--ink-1)]"
            >
              <span className="flex size-5 shrink-0 items-center justify-center rounded-[var(--r-xs)] border border-[var(--accent-line)] bg-[var(--accent-dim)] transition-transform duration-[var(--dur-2)] group-hover:scale-105">
                <Phone className="size-2.5 text-[var(--accent)]" aria-hidden />
              </span>
              {SITE.phone}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="group flex items-center gap-2 text-[length:var(--fs-xs)] tracking-[0.04em] whitespace-nowrap text-[var(--ink-2)] transition-colors hover:text-[var(--ink-1)]"
            >
              <span className="flex size-5 shrink-0 items-center justify-center rounded-[var(--r-xs)] border border-[var(--accent-line)] bg-[var(--accent-dim)] transition-transform duration-[var(--dur-2)] group-hover:scale-105">
                <Mail className="size-2.5 text-[var(--accent)]" aria-hidden />
              </span>
              {SITE.email}
            </a>
          </div>

          <div className="ac-container flex h-[var(--header-h)] items-center gap-4">
            <button
              type="button"
              aria-label="Close menu"
              onClick={onClose}
              className="flex size-10 shrink-0 items-center justify-center rounded-[var(--r-xs)] border border-[var(--accent-line)] bg-[var(--accent-dim)] text-[var(--accent-fill)] transition-[background-color,color,transform] duration-[var(--dur-2)] hover:bg-[var(--accent)] hover:text-[var(--ink-on-accent)] active:scale-95"
            >
              <X className="size-5" aria-hidden />
            </button>
            <Link
              to="/"
              onClick={onClose}
              aria-label="Altees Technology Services home"
            >
              <img
                src={logo}
                alt=""
                className="h-10 w-auto max-w-[11.5rem] object-contain sm:h-12 sm:max-w-[16rem]"
              />
            </Link>
            <Button
              href="/contact"
              size="sm"
              className="ml-auto hidden sm:inline-flex"
            >
              Contact Us
            </Button>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col lg:grid lg:grid-cols-[19rem_minmax(0,1fr)]">
          <nav
            aria-label="Menu categories"
            className="shrink-0 border-b border-[var(--line)] px-4 py-3 lg:border-r lg:border-b-0 lg:px-6 lg:py-8"
          >
            <ul className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
              {NAV_ITEMS.map((item, index) => (
                <li key={item.label} className="shrink-0 lg:shrink">
                  <button
                    type="button"
                    onClick={() => onCategoryChange(item.label)}
                    className={`flex min-h-12 w-full items-center justify-between gap-4 rounded-[var(--r-sm)] px-4 text-left text-[length:var(--fs-sm)] font-medium uppercase tracking-[var(--tr-label)] transition-colors lg:min-h-14 lg:px-5 ${
                      activeCategory === item.label
                        ? "border border-[var(--accent-line)] bg-[var(--accent-dim)] text-[var(--accent-fill)]"
                        : "border border-[var(--line)] text-[var(--ink-1)] hover:border-[var(--accent-line)] hover:text-[var(--accent-fill)] lg:border-0"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden
                      className="font-[family-name:var(--font-jetbrains)] text-[length:var(--fs-label)]"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {activeItem && (
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
              <div className="mb-6">
                <p className="label-mono">Services</p>
                <h2 className="mt-3 text-[length:var(--fs-h2)] font-semibold text-[var(--ink-1)]">
                  {activeItem.label}
                </h2>
                {activeItem.intro && (
                  <p className="mt-2 max-w-2xl text-[length:var(--fs-sm)] leading-[var(--lh-body)] text-[var(--ink-2)]">
                    {activeItem.intro}
                  </p>
                )}
              </div>

              {activeItem.children ? (
                <ul className="grid gap-px overflow-hidden rounded-[var(--r-sm)] border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 xl:grid-cols-3">
                  {activeItem.children.map((child) => (
                    <li key={child.label}>
                      <Link
                        to={child.href ?? activeItem.href}
                        onClick={onClose}
                        className="group flex h-full flex-col justify-between bg-[var(--surface-1)] p-5 transition-colors hover:bg-[var(--accent-dim)] sm:p-6"
                      >
                        <span>
                          <span className="block text-[length:var(--fs-base)] font-medium text-[var(--ink-1)]">
                            {child.label}
                          </span>
                          <span className="mt-2 block text-[length:var(--fs-xs)] leading-[var(--lh-body)] text-[var(--ink-2)]">
                            {child.description}
                          </span>
                        </span>
                        <ArrowRight
                          className="mt-5 size-4 text-[var(--accent)] transition-transform duration-[var(--dur-2)] group-hover:translate-x-1"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <Link
                  to={activeItem.href}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 text-[length:var(--fs-base)] font-medium text-[var(--accent-fill)]"
                >
                  Explore {activeItem.label}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

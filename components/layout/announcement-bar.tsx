import { announcements } from "@/data/site";
import { LanguageSelector } from "./language-selector";

export function AnnouncementBar() {
  return (
    <div className="on-dark relative z-50 bg-deep text-ivory/90">
      <div className="shell flex min-h-10 items-center justify-between gap-4 text-[0.8125rem]">
        <ul className="flex min-w-0 flex-1 items-center overflow-hidden">
          {announcements.map((message, index) => (
            <li
              key={message}
              className={
                index === 0
                  ? "truncate whitespace-nowrap"
                  : `hidden whitespace-nowrap before:mx-3 before:text-gold before:content-['·'] sm:before:mx-4 ${index === 1 ? "sm:list-item sm:list-none" : "lg:list-item lg:list-none"}`
              }
            >
              {message}
            </li>
          ))}
        </ul>
        <div className="shrink-0">
          <LanguageSelector />
        </div>
      </div>
    </div>
  );
}

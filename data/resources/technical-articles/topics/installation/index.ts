import type { TopicLocale } from "../topic-copy";
import en from "./en.json";
import es from "./es.json";
import fr from "./fr.json";
import ko from "./ko.json";
import ru from "./ru.json";
import de from "./de.json";
import it from "./it.json";
import hi from "./hi.json";

export type InstallationLocale = Exclude<TopicLocale, "zh-CN">;
export const installationCopy: Record<InstallationLocale, typeof en> = { en, es, fr, ko, ru, de, it, hi };

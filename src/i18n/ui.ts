// Traductions de l'interface (menu, boutons, pied de page...).
// Le contenu long des pages est dans les vues (src/views/) et les projets
// dans les collections `work` (français) et `work-en` (anglais).

export const languages = {
	fr: 'Français',
	en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'fr';

export const ui = {
	fr: {
		'nav.home': 'Accueil',
		'nav.work': 'Projets',
		'nav.about': 'À propos',
		'nav.menu': 'Menu',
		'lang.switch': 'Switch to English',
		'theme.toggle': 'Thème sombre',
		'meta.title': 'Rayane Besrour | Développeur Full Stack',
		'meta.description':
			'Portfolio de Rayane Besrour, développeur Full Stack web et mobile en région parisienne. Projets, parcours et compétences.',
		'cta.title': 'Vous souhaitez me contacter ?',
		'cta.button': 'Envoyez-moi un message',
		'footer.copied': 'Copié !',
		'work.back': 'Projets',
		'cv.download': 'Télécharger mon CV',
		'cv.href': '/cv/CV_Rayane_Besrour_Developpeur_Full_Stack.pdf',
	},
	en: {
		'nav.home': 'Home',
		'nav.work': 'Projects',
		'nav.about': 'About',
		'nav.menu': 'Menu',
		'lang.switch': 'Passer en français',
		'theme.toggle': 'Dark theme',
		'meta.title': 'Rayane Besrour | Full Stack Developer',
		'meta.description':
			'Portfolio of Rayane Besrour, Full Stack web and mobile developer based in the Paris area. Projects, background and skills.',
		'cta.title': 'Would you like to get in touch?',
		'cta.button': 'Send me a message',
		'footer.copied': 'Copied!',
		'work.back': 'Projects',
		'cv.download': 'Download my resume',
		'cv.href': '/cv/CV_Rayane_Besrour_Full_Stack_Developer_EN.pdf',
	},
} as const;

export type UIKey = keyof (typeof ui)['fr'];

/** Langue de la page, déduite de l'URL : tout ce qui est sous /en/ est en anglais. */
export function getLangFromUrl(url: URL): Lang {
	const [, first] = url.pathname.split('/');
	return first === 'en' ? 'en' : defaultLang;
}

export function useTranslations(lang: Lang) {
	return (key: UIKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/** Chemin d'une page dans une langue donnée, à partir de son chemin français. */
export function localizePath(path: string, lang: Lang): string {
	if (lang === defaultLang) return path;
	return path === '/' ? '/en/' : `/en${path}`;
}

/** Retire le préfixe de langue : /en/work/ -> /work/ */
export function stripLangPrefix(pathname: string): string {
	if (pathname === '/en' || pathname === '/en/') return '/';
	return pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
}

/** Même page dans l'autre langue (sert au bouton FR/EN et aux balises hreflang). */
export function getAlternatePath(pathname: string, target: Lang): string {
	return localizePath(stripLangPrefix(pathname), target);
}

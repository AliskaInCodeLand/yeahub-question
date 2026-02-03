export type NavItemType = {
    id: string
    label: string
    href: string
}


export const NAV_ITEMS: NavItemType[] = [
    {
        id: 'baseQuestions',
        label: 'База вопросов',
        href: '/',
    },
    {
        id: 'quiz',
        label: 'Тренажер',
        href: '/',
    }
]
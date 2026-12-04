export interface NavItem { label: string; href: string }
export interface Social { icon: string; href: string }
export interface Skill { label: string; level: number }
export interface Service { title: string; text: string; icon: string; colClass: string; featured?: boolean }
export interface Project { title: string; tag: string; text: string; image: string; repo: string; demo: string }
export interface Badge { src: string; alt: string }
export interface Stat { value: string; label: string }
export interface Outcome { icon: string; title: string; text: string }
export interface ContactItem { label: string; value: string; icon: string; href?: string }

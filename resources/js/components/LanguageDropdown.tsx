import { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import { useTolgee } from '@tolgee/react';
import { cn } from '@/lib/utils';

interface LanguageDropdownProps {
    className?: string;
}

export default function LanguageDropdown({ className }: LanguageDropdownProps) {
    const tolgee = useTolgee() as any;
    const currentLang = (tolgee?.getLanguage?.() as string) || 'en';
    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        function onDocClick(e: MouseEvent) {
            if (!menuRef.current) return;
            if (!menuRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener('mousedown', onDocClick);
        return () => document.removeEventListener('mousedown', onDocClick);
    }, []);

    const changeLanguage = async (lang: string) => {
        if (lang === currentLang) {
            setOpen(false);
            return;
        }
        if (tolgee?.changeLanguage) {
            await tolgee.changeLanguage(lang);
        } else if (tolgee?.setLanguage) {
            tolgee.setLanguage(lang);
        }
        setOpen(false);
    };

    const labelFor = (lang: string) => (lang === 'de' ? 'Deutsch' : 'English');

    return (
        <div className={cn('relative', className)} ref={menuRef}>
            <Button
                type="button"
                variant="outline"
                size="sm"
                className="min-w-[130px] justify-between"
                onClick={() => setOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={open}
            >
                {labelFor(currentLang)}
                <svg
                    className="ml-2 size-3.5 opacity-70"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                        clipRule="evenodd"
                    />
                </svg>
            </Button>
            {open && (
                <div
                    role="menu"
                    className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-md border border-gray-200 bg-white shadow-md"
                >
                    <div className="py-1">
                        <button
                            type="button"
                            role="menuitem"
                            className={cn(
                                'block w-full px-3 py-2 text-left text-sm hover:bg-gray-50 focus:bg-gray-50 focus:outline-none',
                                currentLang === 'en' && 'bg-gray-50 font-medium'
                            )}
                            onClick={() => changeLanguage('en')}
                        >
                            English
                        </button>
                        <button
                            type="button"
                            role="menuitem"
                            className={cn(
                                'block w-full px-3 py-2 text-left text-sm hover:bg-gray-50 focus:bg-gray-50 focus:outline-none',
                                currentLang === 'de' && 'bg-gray-50 font-medium'
                            )}
                            onClick={() => changeLanguage('de')}
                        >
                            Deutsch
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}



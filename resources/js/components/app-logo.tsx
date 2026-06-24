import { FaIcon } from '@/components/ui/fa-icon';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
                <FaIcon name="leaf" className="size-4" />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">
                    Disperta TPH Sumsel
                </span>
                <span className="truncate text-xs text-muted-foreground">
                    Panel Admin
                </span>
            </div>
        </>
    );
}

import { FaIcon } from '@/components/ui/fa-icon';

type Props = {
    title: string;
    description?: string;
    icon?: string;
};

/**
 * Compact banner used at the top of inner public pages.
 */
export function PageHero({ title, description, icon }: Props) {
    return (
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-700">
            <div className="absolute inset-0 -z-10 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px] opacity-10" />
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
                <div className="flex items-center gap-4">
                    {icon && (
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-xl text-white">
                            <FaIcon name={icon} />
                        </span>
                    )}
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            {title}
                        </h1>
                        {description && (
                            <p className="mt-2 max-w-2xl text-green-50/85">
                                {description}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

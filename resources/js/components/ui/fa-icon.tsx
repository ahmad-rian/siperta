import { fab } from '@fortawesome/free-brands-svg-icons';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { library } from '@fortawesome/fontawesome-svg-core';
import {
    FontAwesomeIcon,
    type FontAwesomeIconProps,
} from '@fortawesome/react-fontawesome';
import { cn } from '@/lib/utils';

// Register the full solid + brands sets so icons can be referenced by name.
library.add(fas, fab);

type FaIconProps = {
    name: string;
    type?: 'solid' | 'brands';
    className?: string;
} & Omit<FontAwesomeIconProps, 'icon'>;

export function FaIcon({ name, type = 'solid', className, ...props }: FaIconProps) {
    return (
        <FontAwesomeIcon
            icon={[type === 'brands' ? 'fab' : 'fas', name as never]}
            className={cn(className)}
            {...props}
        />
    );
}

export default FaIcon;

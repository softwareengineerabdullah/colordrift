// Color Drift — Bottom Drawer (Slide-up Panel) — SVG Icon Support

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import './BottomDrawer.css';

interface DrawerItem {
    icon: ReactNode;
    label: string;
    onClick: () => void;
    badge?: boolean;
}

interface BottomDrawerProps {
    open: boolean;
    onClose: () => void;
    items: DrawerItem[];
}

export function BottomDrawer({ open, onClose, items }: BottomDrawerProps) {
    const drawerRef = useRef<HTMLDivElement>(null);

    // Close on outside click
    useEffect(() => {
        if (!open) return;
        const handle = (e: MouseEvent) => {
            if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
                onClose();
            }
        };
        setTimeout(() => document.addEventListener('click', handle), 10);
        return () => document.removeEventListener('click', handle);
    }, [open, onClose]);

    // Close on back gesture / escape
    useEffect(() => {
        if (!open) return;
        const handle = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handle);
        return () => document.removeEventListener('keydown', handle);
    }, [open, onClose]);

    return (
        <>
            <div className={`drawer-backdrop ${open ? 'open' : ''}`} onClick={onClose} />
            <div ref={drawerRef} className={`bottom-drawer ${open ? 'open' : ''}`}>
                <div className="drawer-handle" onClick={onClose}>
                    <div className="drawer-handle-bar" />
                </div>
                <div className="drawer-items">
                    {items.map((item, i) => (
                        <button
                            key={i}
                            className="drawer-item"
                            onClick={() => { item.onClick(); onClose(); }}
                        >
                            <span className="drawer-item-icon">{item.icon}</span>
                            <span className="drawer-item-label">{item.label}</span>
                            {item.badge && <span className="drawer-item-badge" />}
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
}

import { createRootRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createRootRoute({
    component: () => (
        <>
            <nav style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
                <Link to="/">Acasă</Link>
                <Link to="/about">Despre</Link>
            </nav>
            <hr />
            {/* Aici se va afișa automat pagina curentă */}
            <Outlet />
        </>
    ),
})
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
    component: HomePage,
})

function HomePage() {
    return (
        <div style={{ padding: '1rem' }}>
            <h1>Bun venit pe StudyHub!</h1>
        </div>
    )
}
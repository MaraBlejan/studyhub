import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
    component: AboutPage,
})

function AboutPage() {
    return (
        <div style={{ padding: '1rem' }}>
            <h1>Despre StudyHub</h1>
        </div>
    )
}
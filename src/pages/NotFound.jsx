import Seo from '@/components/shared/Seo'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" path="/404" />
      <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <span className="font-display text-7xl font-bold text-alf">404</span>
        <h1 className="mt-4 text-h2">This page couldn’t be found</h1>
        <p className="mt-3 max-w-md text-steel-500">
          The page may have moved. Let’s get you back to engineering.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/">Back to Home</Button>
          <Button to="/capabilities" variant="secondary">View Capabilities</Button>
        </div>
      </section>
    </>
  )
}

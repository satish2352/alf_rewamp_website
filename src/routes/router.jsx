import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '@/layouts/RootLayout'
import Placeholder from '@/pages/Placeholder'

// Lazy-loaded route modules (code splitting per route)
const Home = lazy(() => import('@/pages/Home'))
const About = lazy(() => import('@/pages/About'))
const Capabilities = lazy(() => import('@/pages/Capabilities'))
const CapabilityDetail = lazy(() => import('@/pages/CapabilityDetail'))
const Products = lazy(() => import('@/pages/Products'))
const ProductDetail = lazy(() => import('@/pages/ProductDetail'))
const Industries = lazy(() => import('@/pages/Industries'))
const Projects = lazy(() => import('@/pages/Projects'))
const ProjectDetail = lazy(() => import('@/pages/ProjectDetail'))
const Quality = lazy(() => import('@/pages/Quality'))
const Careers = lazy(() => import('@/pages/Careers'))
const JobDetail = lazy(() => import('@/pages/JobDetail'))
const Blog = lazy(() => import('@/pages/Blog'))
const BlogPost = lazy(() => import('@/pages/BlogPost'))
const Sustainability = lazy(() => import('@/pages/Sustainability'))
const SupplierRegistration = lazy(() => import('@/pages/SupplierRegistration'))
const Privacy = lazy(() => import('@/pages/Privacy'))
const Terms = lazy(() => import('@/pages/Terms'))
const Contact = lazy(() => import('@/pages/Contact'))
const RequestQuote = lazy(() => import('@/pages/RequestQuote'))
const NotFound = lazy(() => import('@/pages/NotFound'))

const Fallback = () => (
  <div className="flex min-h-[50vh] items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-steel-200 border-t-alf" />
  </div>
)

const page = (el) => <Suspense fallback={<Fallback />}>{el}</Suspense>

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: page(<Home />) },

      { path: 'about', element: page(<About />) },
      { path: 'about/overview', element: page(<About />) },
      {
        path: 'about/leadership',
        element: <Placeholder overline="About" title="Leadership" path="/about/leadership"
          description="Meet the management team guiding ALF Engineering." />,
      },
      {
        path: 'about/vision-values',
        element: <Placeholder overline="About" title="Vision & Values" path="/about/vision-values"
          description="The vision, mission and core values that drive us." />,
      },

      { path: 'capabilities', element: page(<Capabilities />) },
      { path: 'capabilities/:slug', element: page(<CapabilityDetail />) },

      { path: 'products', element: page(<Products />) },
      { path: 'products/:slug', element: page(<ProductDetail />) },

      { path: 'industries', element: page(<Industries />) },

      { path: 'projects', element: page(<Projects />) },
      { path: 'projects/:slug', element: page(<ProjectDetail />) },

      { path: 'quality', element: page(<Quality />) },
      { path: 'sustainability', element: page(<Sustainability />) },
      { path: 'careers', element: page(<Careers />) },
      { path: 'careers/:jobId', element: page(<JobDetail />) },
      { path: 'blog', element: page(<Blog />) },
      { path: 'blog/:slug', element: page(<BlogPost />) },

      { path: 'contact', element: page(<Contact />) },
      { path: 'request-quote', element: page(<RequestQuote />) },
      { path: 'supplier-registration', element: page(<SupplierRegistration />) },
      { path: 'privacy', element: page(<Privacy />) },
      { path: 'terms', element: page(<Terms />) },

      { path: '*', element: page(<NotFound />) },
    ],
  },
])

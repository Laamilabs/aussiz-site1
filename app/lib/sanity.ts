import {createClient} from 'next-sanity'
import {createImageUrlBuilder, type SanityImageObject, type SanityImageSource} from '@sanity/image-url'

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'ky6i3wky',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2026-11-24',
  useCdn: true,
  token: process.env.SANITY_API_READ_TOKEN,
})

const imageBuilder = createImageUrlBuilder(sanityClient)

export function urlForImage(source: SanityImageSource, width: number, height?: number) {
  const builder = imageBuilder.image(source).width(width).auto('format')
  return height ? builder.height(height).fit('crop').url() : builder.fit('max').url()
}

export type SanityImage = SanityImageObject & {
  _key?: string
  _type: 'image'
  alt?: string
  caption?: string
  asset: SanityImageObject['asset'] & {
    metadata?: {dimensions?: {width: number; height: number}}
  }
}

export type ExamFormat = 'IOC' | 'IOC/P'
export type ExamDate = {
  _id: string
  date: string
  testTypes: string[]
  testFormat?: ExamFormat
  status: 'available' | 'full' | 'cancelled'
  bookingNote?: string
}

export async function getExamDates(): Promise<ExamDate[]> {
  try {
    return await sanityClient.fetch(
      `*[_type == "examDate" && defined(date)] | order(date asc) { _id, date, testTypes, testFormat, status, bookingNote }`,
      {},
      { next: { revalidate: 300 } },
    )
  } catch (error) {
    console.error('Could not load IELTS dates from Sanity', error)
    return []
  }
}

export type Program = {
  _id: string
  title: string
  slug: string
  category: string
  image: string
  level?: string
  duration?: string
  format?: string
  price?: string
  description?: string
  featured?: boolean
}

export async function getPrograms(): Promise<Program[]> {
  try {
    return await sanityClient.fetch(
      `*[_type == "program" && active == true && defined(slug.current)] | order(order asc, title asc) {
        _id, title, "slug": slug.current, category, image, level, duration, format, price, description, featured
      }`,
      {},
      { next: { revalidate: 300 } },
    )
  } catch (error) {
    console.error('Could not load programs from Sanity', error)
    return []
  }
}

export async function getProgramImage(slug: string): Promise<string | undefined> {
  const programs = await getPrograms()
  return programs.find((program) => program.slug === slug)?.image
}

export type PostBlock = {
  _key: string
  _type: 'block'
  children?: {text?: string; marks?: string[]}[]
  style?: string
  listItem?: 'bullet' | 'number'
  level?: number
  markDefs?: {_key: string; _type: string; href?: string}[]
}
export type PostBodyItem = PostBlock | SanityImage
export type Post = {
  _id: string
  _updatedAt?: string
  title: string
  slug: string
  publishedAt: string
  category?: string
  excerpt: string
  featuredImage?: SanityImage
  gallery?: SanityImage[]
  body?: PostBodyItem[]
}

export const postProjection = `
  _id,
  _updatedAt,
  title,
  "slug": slug.current,
  publishedAt,
  category,
  excerpt,
  "featuredImage": featuredImage{..., asset->{_id, url, metadata{dimensions{width, height}}}},
  "gallery": gallery[]{..., asset->{_id, url, metadata{dimensions{width, height}}}},
  "body": body[]{
    ...,
    _type == "image" => {..., asset->{_id, url, metadata{dimensions{width, height}}}}
  }
`

export async function getPosts(): Promise<Post[]> {
  try {
    return await sanityClient.fetch(
      `*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) { ${postProjection} }`,
      {},
      { next: { revalidate: 300 } },
    )
  } catch (error) {
    console.error('Could not load posts from Sanity', error)
    return []
  }
}

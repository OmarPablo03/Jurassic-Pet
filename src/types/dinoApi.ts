export interface DinoApiResult {
  id: number
  name: string
  temporalRange: string
  diet: string
  locomotionType: string
  description: string
  image: {
    title: string
    imageURL: string
    author: string
  }
}

export interface DinoApiResponse {
  count: number
  data: DinoApiResult[]
}
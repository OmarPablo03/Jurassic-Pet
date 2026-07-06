export interface PbdbOccurrence {
  cll: string
  cc2: string
  sfm?: string
  eag: number
  lag: number
  lat?: number
  lng?: number
}

export interface PbdbResponse {
  records: PbdbOccurrence[]
}
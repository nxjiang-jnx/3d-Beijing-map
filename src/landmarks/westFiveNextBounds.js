import {bankSurvey} from './westXinhuaFiveSurvey.js'

const c=Math.cos(.0415),s=Math.sin(.0415)
export const westFiveNextGeo=([x,n])=>[116.390987+(c*x-s*n)/85500,39.91238+(s*x+c*n)/111034]
// Building exclusions only. Keep the avenue, gaps and courtyards open.
export const westFiveNextBounds=bankSurvey.map(row=>row[8].map(westFiveNextGeo))

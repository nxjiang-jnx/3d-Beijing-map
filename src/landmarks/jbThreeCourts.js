// gardens7/1_-1/403. Three source courts; no projecting trim on the
// shared wall with 401. Storeys, openings and roof finish inferred.
const outline=[[1857.9,-462.5],[1848.3,-462.6],[1849.8,-412.3],[1859.1,-412.4],[1859.1,-421],[1858.9,-422.8],[1858.9,-428]]
const courts=[
  [[1853,-432.4],[1855.5,-432.6],[1856.1,-419.8],[1853.7,-419.6]],
  [[1854.9,-446],[1855,-440.9],[1852.6,-440.9],[1852.5,-446]],
  [[1852.6,-453.6],[1852.5,-456.7],[1854.6,-456.7],[1854.7,-453.7]]
]
const westWing=[[1834.2,-419.9],[1834.5,-412.1],[1849.8,-412.3],[1848.3,-462.6],[1833,-462.5]]
const westCourts=[
  [[1839.5,-432.5],[1844,-432.7],[1844.6,-421.2],[1840.1,-421]],
  [[1842.7,-445.7],[1842.8,-441.3],[1838.6,-441.1],[1838.5,-445.5]],
  [[1838.2,-452.8],[1838.1,-456.2],[1842.8,-456.4],[1842.9,-453]]
]
export const bounds=[outline,westWing].map(r=>r.map(([x,z])=>[116.3908+x/85500,39.914-z/111034]))
export function draw(shop){
  // Source 399 shares its east wall with 403. No openings on that seam.
  shop.extrude('stone',westWing,0,10.5,0xb6aa94,'building',westCourts)
  shop.cap('concrete',westWing,10.51,0x717778,'roof',westCourts)
  shop.extrude('stone',outline,0,10.5,0xb9afa0,'building',courts)
  shop.cap('concrete',outline,10.51,0x777874,'roof',courts)
  for(const [a,b,count] of [[westWing[1],westWing[2],5],[outline[2],outline[3],3]]){
    const pt=(u,y)=>[a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1])+.035,y]
    for(let j=0;j<count;j++)for(const h of [1.03,4.32,7.62]){
      const door=count===5&&j===2&&h<2
      shop.band('glass',pt((j+.18)/count,door?.12:h),pt((j+.82)/count,door?.12:h),door?2.8:1.95,0x475865,'building')
    }
  }
  const west=(z,y)=>[1833+(z+462.5)*1.2/42.6-.025,z,y]
  for(const z of [-459,-455,-451,-444,-440,-436,-430,-426,-422]){
    for(const y of [.93,4.29,7.65])shop.band('glass',west(z-1,y),west(z+1,y),1.94,0x4b5a62,'building')
  }
}

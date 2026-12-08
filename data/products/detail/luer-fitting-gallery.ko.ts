const koreanLuerPhotoAlts: Readonly<Record<string, string>> = {
  "LP one-piece male Luer fittings in multiple colors, shown in a row": "여러 색상의 LP 일체형 수 루어 피팅을 나란히 배치한 모습",
  "LP one-piece male Luer fittings connected to mating fittings, assembled color options shown in a row": "상대 피팅과 결합한 여러 색상의 LP 일체형 수 루어 피팅을 나란히 배치한 모습",
  "Side view of LP one-piece male Luer fitting assemblies showing the hose barb connections": "호스 바브 연결부가 보이는 LP 일체형 수 루어 조립품의 측면",
  "Male Luer fittings with colored locking collars, assembled color options shown in a row": "여러 색상의 잠금 링을 장착한 수 루어 피팅을 나란히 배치한 모습",
  "Male Luer fitting and locking collar assembly examples in multiple colors": "여러 색상의 수 루어 피팅과 잠금 링 조립 예시",
  "Luer locking collar assembly example connected to bulkhead fittings on a panel": "패널 관통형 피팅에 연결한 잠금 링 방식의 루어 조립 예시",
  "Luer plug inserted into a mating Luer fitting, assembly example": "루어 플러그를 맞는 루어 피팅에 끼운 조립 예시",
  "Luer plugs shown alongside an assembled plug and mating fitting": "루어 플러그 단품과 플러그를 상대 피팅에 끼운 조립품",
};

export function getKoreanLuerPhotoAlt(source: string): string | undefined {
  return koreanLuerPhotoAlts[source];
}

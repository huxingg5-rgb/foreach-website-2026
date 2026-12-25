import type { TopicLocale } from "./topic-copy";

type RearMountingCopy = {
  screws: string;
  alignment: string;
  label: string[];
  caption: string;
  alt: string;
};

// The spacing is given with the motor above the pump body, as in the photograph.
export const dpl30RearMounting: Record<Exclude<TopicLocale, "zh-CN">, RearMountingCopy> = {
  en: {
    screws: "For rear mounting of the DPL30 with a brushed motor, we recommend four <strong>ST3 self-tapping screws</strong>. Choose screws <strong>4 mm longer than the thickness of the mounting plate</strong>. For example, use ST3 × 6 mm screws for a plate 2 mm thick. Screws of the wrong size can crack the pump body.",
    alignment: "With the motor at the top as shown, the mounting holes are 26 mm apart horizontally and 19 mm apart vertically, measured center to center. Leave enough room to connect the tubing and remove the pump. Align the through holes in the plate with the four holes circled in red. Pass the screws through the plate and drive them into the pump body.",
    label: ["Mounting", "holes"],
    caption: "Four rear mounting holes on the brushed DPL30",
    alt: "Rear view of the brushed DPL30. Red circles mark the four corner holes for the ST3 screws.",
  },
  es: {
    screws: "Para fijar la DPL30 con motor de escobillas por los cuatro orificios posteriores, recomendamos cuatro <strong>tornillos autorroscantes ST3</strong>. La longitud de los tornillos debe ser igual al <strong>espesor de la placa de montaje más 4 mm</strong>. Por ejemplo, para una placa de 2 mm de espesor, utilice tornillos ST3 × 6 mm. Un tamaño de tornillo inadecuado puede agrietar el cuerpo de la bomba.",
    alignment: "Con el motor hacia arriba, como se muestra en la imagen, la distancia entre centros es de 26 mm en horizontal y 19 mm en vertical. Deje espacio para conectar los tubos y desmontar la bomba. Alinee los orificios pasantes de la placa con los cuatro orificios marcados con círculos rojos. Pase los tornillos por la placa y enrósquelos en el cuerpo de la bomba.",
    label: ["Orificios", "de fijación"],
    caption: "Los cuatro orificios de fijación traseros de la DPL30 con motor de escobillas",
    alt: "Los círculos rojos indican dónde van los tornillos ST3 en las cuatro esquinas de la cara posterior de la DPL30 con motor de escobillas.",
  },
  fr: {
    screws: "Pour fixer la DPL30 à moteur à balais par les quatre trous à l’arrière du corps de pompe, nous recommandons quatre <strong>vis autotaraudeuses ST3</strong>. La longueur des vis doit être égale à <strong>l’épaisseur de la plaque de montage plus 4 mm</strong>. Par exemple, pour une plaque de 2 mm d’épaisseur, utilisez des vis ST3 × 6 mm. Des vis de dimensions inadaptées risquent de fissurer le corps de pompe.",
    alignment: "Lorsque le moteur est orienté vers le haut, comme sur la photo, l’entraxe des trous est de 26 mm à l’horizontale et de 19 mm à la verticale. Prévoyez assez de place pour raccorder les tubes et démonter la pompe. Alignez les trous traversants de la plaque sur les quatre trous entourés en rouge. Passez les vis à travers la plaque, puis vissez-les dans le corps de pompe.",
    label: ["Trous de", "fixation"],
    caption: "Les quatre trous de fixation à l’arrière de la DPL30 à moteur à balais",
    alt: "Les cercles rouges repèrent les trous des vis ST3 aux quatre coins de la face arrière de la DPL30 à moteur à balais.",
  },
  ko: {
    screws: "브러시 모터형 DPL30의 뒷면 장착 구멍 4개를 이용해 펌프를 고정할 때는 <strong>ST3 태핑 나사 4개</strong>를 권장합니다. 나사 길이는 <strong>장착판 두께에 4 mm를 더한 값</strong>입니다. 예를 들어 장착판 두께가 2 mm이면 ST3 × 6 mm 나사를 사용합니다. 규격이 맞지 않는 나사를 사용하면 펌프 본체에 균열이 생길 수 있습니다.",
    alignment: "사진과 같이 모터가 위를 향할 때 장착 구멍의 중심 간 거리는 가로 26 mm, 세로 19 mm입니다. 튜브 연결과 펌프 탈착에 필요한 공간을 확보합니다. 장착판의 관통 구멍을 빨간색 원으로 표시한 구멍 4개에 맞춥니다. 나사를 장착판에 통과시킨 다음 펌프 본체에 조여 고정합니다.",
    label: ["뒷면", "장착 구멍"],
    caption: "브러시 모터형 DPL30의 뒷면 장착 구멍 4개",
    alt: "브러시 모터형 DPL30 본체 뒷면의 네 모서리에 ST3 태핑 나사를 조일 위치가 빨간색 원으로 표시되어 있습니다.",
  },
  ru: {
    screws: "Для крепления насоса DPL30 с коллекторным двигателем через четыре отверстия на задней стороне корпуса рекомендуем использовать четыре <strong>самонарезающих винта ST3</strong>. Длина винта должна быть <strong>на 4 мм больше толщины монтажной пластины</strong>. Например, для пластины толщиной 2 мм подойдут винты ST3 × 6 мм. Винты неподходящего размера могут вызвать трещины в корпусе насоса.",
    alignment: "Если двигатель направлен вверх, как на фото, расстояние между центрами отверстий составляет 26 мм по горизонтали и 19 мм по вертикали. Оставьте место для подключения трубок и снятия насоса. Совместите сквозные отверстия пластины с четырьмя отверстиями, обведёнными красным. Пропустите винты через пластину и вверните их в корпус насоса.",
    label: ["Крепёжные", "отверстия"],
    caption: "Четыре крепёжных отверстия на задней стороне насоса DPL30 с коллекторным двигателем",
    alt: "Красными кругами отмечены отверстия под винты ST3 по четырём углам задней стенки корпуса DPL30 с коллекторным двигателем.",
  },
  de: {
    screws: "Für die Montage der DPL30 mit Bürstenmotor an den vier rückseitigen Bohrungen empfehlen wir vier <strong>selbstschneidende Schrauben der Größe ST3</strong>. Die <strong>Schraubenlänge ergibt sich aus der Dicke der Montageplatte plus 4 mm</strong>. Verwenden Sie beispielsweise bei einer 2 mm dicken Platte Schrauben der Größe ST3 × 6 mm. Schrauben der falschen Größe können Risse im Pumpengehäuse verursachen.",
    alignment: "Zeigt der Motor wie abgebildet nach oben, beträgt der Mittenabstand der Bohrungen horizontal 26 mm und vertikal 19 mm. Lassen Sie Platz für die Schlauchanschlüsse sowie für den Ein- und Ausbau. Richten Sie die Durchgangsbohrungen der Montageplatte an den vier rot eingekreisten Bohrungen aus. Führen Sie die Schrauben durch die Platte und drehen Sie sie in das Pumpengehäuse ein.",
    label: ["Montage-", "bohrungen"],
    caption: "Vier Befestigungsbohrungen auf der Rückseite der DPL30 mit Bürstenmotor",
    alt: "Rote Kreise markieren die Bohrungen für die ST3-Schrauben an den vier Ecken der Gehäuserückseite der DPL30 mit Bürstenmotor.",
  },
  it: {
    screws: "Per fissare la DPL30 con motore a spazzole tramite i quattro fori sul retro del corpo pompa, consigliamo quattro <strong>viti autofilettanti ST3</strong>. La lunghezza delle viti deve essere pari allo <strong>spessore della piastra di montaggio più 4 mm</strong>. Ad esempio, per una piastra spessa 2 mm usa viti ST3 × 6 mm. Viti di misura errata possono provocare crepe nel corpo pompa.",
    alignment: "Con il motore rivolto verso l’alto, come nella foto, l’interasse dei fori è di 26 mm in orizzontale e di 19 mm in verticale. Lascia spazio per collegare i tubi e smontare la pompa. Allinea i fori passanti della piastra ai quattro fori cerchiati in rosso. Inserisci le viti attraverso la piastra e avvitale nel corpo pompa.",
    label: ["Fori di", "fissaggio"],
    caption: "I quattro fori di fissaggio sul retro della DPL30 con motore a spazzole",
    alt: "I cerchi rossi indicano i fori per le viti ST3 ai quattro angoli della faccia posteriore della DPL30 con motore a spazzole.",
  },
  hi: {
    screws: "ब्रश वाली मोटर से लैस DPL30 पंप को पीछे के चार छेदों से माउंट करने के लिए हम चार <strong>ST3 सेल्फ़-टैपिंग स्क्रू</strong> लगाने की सलाह देते हैं। स्क्रू की लंबाई <strong>माउंटिंग प्लेट की मोटाई से 4 mm अधिक</strong> होनी चाहिए। उदाहरण के लिए, 2 mm मोटी प्लेट के लिए ST3 × 6 mm के स्क्रू इस्तेमाल करें। गलत आकार के स्क्रू लगाने से पंप की बॉडी में दरार पड़ सकती है।",
    alignment: "चित्र में दिखाए अनुसार मोटर ऊपर की ओर हो तो छेदों के केंद्रों के बीच की दूरी क्षैतिज दिशा में 26 mm और ऊर्ध्वाधर दिशा में 19 mm होती है। ट्यूब जोड़ने और पंप लगाने व निकालने के लिए पर्याप्त जगह छोड़ें। माउंटिंग प्लेट के आर-पार बने छेदों को लाल घेरों से चिह्नित चार छेदों के साथ मिलाएँ। फिर स्क्रू को प्लेट से गुज़ारकर पंप की बॉडी में कसें।",
    label: ["पीछे के", "माउंटिंग छेद"],
    caption: "ब्रश वाली मोटर से लैस DPL30 पंप के पीछे के चार माउंटिंग छेद",
    alt: "लाल घेरों में ब्रश वाली मोटर से लैस DPL30 पंप की बॉडी के पीछे चारों कोनों पर ST3 स्क्रू लगाने के छेद दिखाए गए हैं।",
  },
};

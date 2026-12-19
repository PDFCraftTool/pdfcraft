/**
 * Svenskt verktygsinnehåll för SEO
 * Innehåller detaljerade beskrivningar, steg-för-steg-guider, användningsområden och vanliga frågor för alla 132 verktyg
 * Requirements: 4.2-4.5 - Tool page content (description, how-to, use cases, FAQ)
 */

import { ToolContent } from '@/types/tool';

/**
 * Svensk innehållskarta för verktyg
 * Varje verktyg har: title, metaDescription, keywords, description, howToUse (3+ steg), useCases (3+ scenarier), faq (3+ frågor)
 */
export const toolContentSv: Record<string, ToolContent> = {
  // ==================== POPULÄRA VERKTYG ====================
  'pdf-multi-tool': {
    title: 'Multiverktyg för PDF',
    metaDescription: 'Allt-i-ett-verktyg för PDF: slå ihop, dela, organisera, ta bort, rotera och extrahera sidor på ett och samma ställe.',
    keywords: ['multiverktyg pdf', 'pdf-redigerare', 'slå ihop pdf', 'dela pdf', 'organisera pdf', 'allt i ett pdf'],
    description: `
      <p>Multiverktyg för PDF är en komplett lösning för all sidhantering i PDF-dokument. Det här kraftfulla allt-i-ett-verktyget samlar flera PDF-åtgärder i ett enda lättöverskådligt gränssnitt, så att du sparar både tid och arbete.</p>
      <p>Oavsett om du behöver slå ihop flera dokument, dela en stor PDF i mindre filer, ändra sidordning, ta bort oönskat innehåll, rotera sidor eller extrahera utvalda avsnitt klarar verktyget allt utan att du behöver byta mellan olika program.</p>
      <p>All bearbetning sker direkt i din webbläsare, vilket håller dina dokument privata och säkra. Inga filer laddas upp till någon server.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil i uppladdningsområdet, eller klicka för att bläddra och välja filer från din enhet.' },
      { step: 2, title: 'Välj åtgärd', description: 'Välj bland de tillgängliga åtgärderna: slå ihop, dela, organisera, ta bort sidor, rotera, lägg till tomma sidor eller extrahera sidor.' },
      { step: 3, title: 'Anpassa inställningar', description: 'Justera inställningarna för den valda åtgärden, till exempel sidintervall, rotationsvinklar eller ordning vid sammanslagning.' },
      { step: 4, title: 'Bearbeta och ladda ner', description: 'Klicka på bearbetningsknappen och ladda ner din uppdaterade PDF när åtgärden är klar.' },
    ],
    useCases: [
      { title: 'Förbered dokument', description: 'Förbered dokument inför inlämning genom att ta bort onödiga sidor, ändra sidordning och slå ihop flera filer.', icon: 'file-check' },
      { title: 'Sammanställ rapporter', description: 'Kombinera flera rapportdelar, lägg till försättsblad och organisera kapitel i ett enda proffsigt dokument.', icon: 'book-open' },
      { title: 'Hantera arkiv', description: 'Dela upp stora arkivfiler i hanterbara delar, extrahera relevanta sidor och strukturera om äldre dokument.', icon: 'archive' },
    ],
    faq: [
      { question: 'Hur många PDF-filer kan jag bearbeta samtidigt?', answer: 'Du kan ladda upp och bearbeta upp till 10 PDF-filer samtidigt, med en sammanlagd maxstorlek på 500 MB.' },
      { question: 'Behålls mina bokmärken?', answer: 'Ja, när du slår ihop PDF-filer bevarar verktyget befintliga bokmärken och kan dessutom slå samman dem till en gemensam bokmärkesstruktur.' },
      { question: 'Finns det någon sidgräns?', answer: 'Det finns ingen fast sidgräns. Verktyget klarar dokument med hundratals sidor, även om mycket stora filer kan ta något längre tid att bearbeta.' },
    ],
  },

  'merge-pdf': {
    title: 'Slå ihop PDF',
    metaDescription: 'Slå ihop flera PDF-filer, bilder (JPG/PNG), Office-dokument (Word/Excel/PowerPoint) och text till en enda samlad PDF. Kostnadsfritt onlineverktyg med dra-och-släpp.',
    keywords: ['slå ihop pdf', 'kombinera filer', 'sammanfoga pdf', 'bilder till pdf', 'word till pdf slå ihop', 'pdf-sammanslagning'],
    description: `
      <p>Med Slå ihop PDF kan du snabbt och enkelt sammanfoga flera PDF-dokument, bilder (JPG, PNG, WebP, BMP), Office-dokument (Word, Excel, PowerPoint) och ren text till en enda samlad PDF-fil. Oavsett om du ska sammanställa rapporter i olika format, kombinera skannade kvitton eller bygga en presentation blir arbetet smidigt.</p>
      <p>Ladda bara upp filerna, ordna dem som du vill med dra och släpp och slå ihop dem till ett dokument. Filer som inte är i PDF-format konverteras automatiskt till högupplösta PDF-sidor under bearbetningen, och bokmärken kan skapas automatiskt utifrån namnet på varje källfil.</p>
      <p>All konvertering och sammanslagning sker lokalt i din webbläsare, vilket garanterar full integritet för känsliga dokument utan uppladdning till externa servrar.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp filer', description: 'Dra och släpp PDF-filer, bilder (JPG/PNG), Office-dokument (Word/Excel/PowerPoint) eller textfiler i uppladdningsområdet.' },
      { step: 2, title: 'Ordna filerna', description: 'Dra och släpp filkorten för att lägga dem i önskad ordning. För bilder visas förhandsvisningar direkt.' },
      { step: 3, title: 'Slå ihop och ladda ner', description: 'Klicka på Slå ihop för att automatiskt konvertera och sammanfoga alla filer till en enda PDF, och ladda sedan ner resultatet.' },
    ],
    useCases: [
      { title: 'Arkivering av blandade format', description: 'Slå ihop avtal, ID-foton, kvitton, fakturor och anteckningar till ett komplett arkivdokument.', icon: 'briefcase' },
      { title: 'Samla affärsrapporter', description: 'Sammanfoga analyser i Word, ekonomitabeller i Excel och presentationsbilder i PowerPoint till en samlad rapport.', icon: 'file-text' },
      { title: 'Skapa portfolior', description: 'Kombinera designbilder (JPG/PNG) och beskrivande texter till en genomarbetad och proffsig portfolio.', icon: 'image' },
    ],
    faq: [
      { question: 'Vilka filformat kan jag slå ihop?', answer: 'Du kan kombinera vanliga PDF-filer, bilder (JPG, PNG, WebP, BMP, SVG), Office-dokument (Word .docx/.doc, Excel .xlsx/.xls, PowerPoint .pptx/.ppt) och textfiler (.txt, .md).' },
      { question: 'Hur många filer kan jag slå ihop samtidigt?', answer: 'Du kan slå ihop upp till 100 filer åt gången, med en sammanlagd storlek på upp till 500 MB.' },
      { question: 'Behåller filer som inte är PDF sin bildkvalitet?', answer: 'Ja! Bilder och dokument återges i hög upplösning och anpassas till standardsidor utan förstörande komprimering.' },
      { question: 'Kan jag slå ihop lösenordsskyddade PDF-filer?', answer: 'Lösenordsskyddade PDF-filer måste dekrypteras först. Använd vårt verktyg Dekryptera PDF för att ta bort lösenordet innan du slår ihop dem.' },
    ],
  },

  'rotate-custom': {
    title: 'Rotera med valfri vinkel',
    metaDescription: 'Rotera PDF-sidor med valfri vinkel. Exakt anpassad rotation för att räta upp skannade dokument.',
    keywords: ['rotera pdf valfri vinkel', 'räta upp pdf', 'justera lutning pdf', 'anpassad rotation pdf'],
    description: `
      <p>Rotera med valfri vinkel ger dig full kontroll över sidornas riktning i din PDF. Till skillnad från vanliga rotationsverktyg som bara stöder steg om 90 grader kan du här rotera sidor med exakt den vinkel du behöver.</p>
      <p>Det passar perfekt för att räta upp skannade dokument som hamnat lite snett, eller för att justera diagram och ritningar till rätt läge. Du kan korrigera enskilda sidor eller tillämpa samma rotation på hela dokumentet.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata medan du får exakt uppriktning.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF', description: 'Ladda upp PDF-filen med sidorna du behöver rotera.' },
      { step: 2, title: 'Ange rotationsvinkel', description: 'Skriv in exakt gradtal för varje sida, eller ange en gemensam vinkel för alla sidor.' },
      { step: 3, title: 'Förhandsgranska och justera', description: 'Använd förhandsvisningen i realtid för att kontrollera att sidorna ligger helt rakt.' },
      { step: 4, title: 'Verkställ och ladda ner', description: 'Klicka på Rotera för att spara ändringarna och ladda ner din upprätade PDF.' },
    ],
    useCases: [
      { title: 'Skannade dokument', description: 'Räta upp skannade sidor som matats in snett i skannern.', icon: 'scan' },
      { title: 'Tekniska ritningar', description: 'Justera riktningen på tekniska ritningar och skisser med hög precision.', icon: 'ruler' },
      { title: 'Kreativa layouter', description: 'Skapa egna layouter genom att rotera sidor till valfria vinklar.', icon: 'pen-tool' },
    ],
    faq: [
      { question: 'Kan jag rotera med decimaler, till exempel 45,5 grader?', answer: 'Just nu stöder verktyget hela grader, men vi arbetar på stöd för decimalprecision.' },
      { question: 'Påverkar rotationen sidinnehållet?', answer: 'Innehållet roteras visuellt och sidstorleken anpassas automatiskt så att hela det roterade innehållet får plats.' },
      { question: 'Kan jag rotera bara en enskild sida?', answer: 'Ja, du kan ange en egen rotationsvinkel för en enskild sida och lämna övriga sidor orörda.' },
    ],
  },

  'grid-combine': {
    title: 'Slå ihop PDF i rutnät',
    metaDescription: 'Placera flera PDF-filer på samma sida i ett flexibelt rutnät. Ordna 2, 4, 6, 9 eller fler PDF-filer per sida med ramar och mellanrum.',
    keywords: ['slå ihop pdf i rutnät', 'pdf-rutnät', 'pdf-kollage', 'flera pdf på en sida', 'pdf n-up', 'kombinera pdf i rutnät'],
    description: `
      <p>Med Slå ihop PDF i rutnät kan du samla flera separata PDF-filer på en och samma sida. Till skillnad från vanliga Slå ihop PDF, som lägger sidor efter varandra, eller N-up, som placerar sidor från ett och samma dokument på ett ark, hämtar det här verktyget flera separata filer och ordnar dem sida vid sida i ett anpassningsbart rutnät.</p>
      <p>Du kan välja mellan olika rutnätsupplägg som 2×1, 2×2 och 3×3. Det är perfekt för att jämföra olika dokument, ta fram komprimerat utdelningsmaterial från flera källor eller skriva ut flera korta filer på samma ark.</p>
      <p>Anpassa resultatet med egna inställningar för sidstorlek, orientering, marginaler, mellanrum och ramar. All bearbetning sker lokalt i webbläsaren för maximal integritet.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF-filer', description: 'Ladda upp två eller flera PDF-filer som du vill kombinera. Du kan ändra ordningen efter behov.' },
      { step: 2, title: 'Välj rutnätslayout', description: 'Välj önskat rutnät (till exempel 2×2 för 4 filer per sida eller 3×3 för 9 filer per sida).' },
      { step: 3, title: 'Anpassa utseendet', description: 'Justera inställningar som sidstorlek (A4, Letter), orientering, mellanrum mellan sidorna och ramar.' },
      { step: 4, title: 'Slå ihop och ladda ner', description: 'Klicka på "Slå ihop PDF-filer" för att skapa dokumentet med rutnätslayout och ladda ner resultatet.' },
    ],
    useCases: [
      { title: 'Visuell jämförelse', description: 'Placera olika versioner av en design eller ett dokument sida vid sida på samma sida för enkel jämförelse.', icon: 'layout-grid' },
      { title: 'Utskrift av åhörarkopior', description: 'Samla flera korta dokument eller presentationsbilder på ett och samma ark för att spara papper och utskriftskostnader.', icon: 'printer' },
      { title: 'Portfoliobyggande', description: 'Visa upp flera projektfiler i en prydlig och överskådlig rutnätsvy.', icon: 'image' },
    ],
    faq: [
      { question: 'Vad är skillnaden jämfört med N-up?', answer: 'N-up tar sidor från EN PDF-fil och placerar dem på samma ark. Slå ihop PDF i rutnät tar FLERA OLIKA PDF-filer och lägger dem bredvid varandra på samma ark.' },
      { question: 'Hur många filer kan jag kombinera?', answer: 'Du kan kombinera upp till 100 filer beroende på webbläsarens minne, och layouter som 4×4 rymmer upp till 16 filer per sida.' },
      { question: 'Kan jag lägga till ramar?', answer: 'Ja, du kan lägga till ramar runt varje PDF-fil och välja egen ramfärg.' },
    ],
  },

  'split-pdf': {
    title: 'Dela PDF',
    metaDescription: 'Dela PDF-filer i flera dokument. Extrahera specifika sidor eller dela upp efter sidintervall.',
    keywords: ['dela pdf', 'splitta pdf', 'dela upp pdf', 'extrahera sidor', 'pdf-delare'],
    description: `
      <p>Med Dela PDF kan du dela upp ett enskilt PDF-dokument i flera mindre filer. Det passar utmärkt för att plocka ut enskilda kapitel, separera sammanslagna dokument eller skapa separata filer ur en flersidig PDF.</p>
      <p>Du kan dela efter valfria sidintervall, extrahera enstaka sidor eller dela upp dokumentet med jämna mellanrum. Den visuella förhandsvisningen gör det enkelt att välja exakt rätt sidor.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp PDF-filen eller klicka för att bläddra och välja filen du vill dela.' },
      { step: 2, title: 'Välj delningsmetod', description: 'Välj hur dokumentet ska delas: efter sidintervall, genom att extrahera valda sidor eller med fasta sidintervall.' },
      { step: 3, title: 'Ange sidintervall', description: 'Skriv in sidnumren eller intervallen du vill plocka ut (t.ex. 1-5, 8, 10-15).' },
      { step: 4, title: 'Dela och ladda ner', description: 'Klicka på Dela för att skapa de nya PDF-filerna och ladda ner dem en och en eller som ett ZIP-arkiv.' },
    ],
    useCases: [
      { title: 'Extrahera kapitel', description: 'Dela upp en bok eller handbok i separata kapitel för enklare läsning eller delning.', icon: 'book' },
      { title: 'Separera sammanskannade dokument', description: 'Dela upp en bunt skannade handlingar i en egen fil för varje originaldokument.', icon: 'copy' },
      { title: 'Skapa utdelningsmaterial', description: 'Plocka ut valda bilder eller sidor från en presentation för att skapa riktat utdelningsmaterial.', icon: 'presentation' },
    ],
    faq: [
      { question: 'Kan jag dela en PDF i enskilda sidor?', answer: 'Ja, du kan dela en PDF i separata ensidiga filer genom att välja alternativet att dela vid varje sida.' },
      { question: 'Vad händer med bokmärken när filen delas?', answer: 'Bokmärken som hör till de utvalda sidintervallen bevaras i de nya PDF-filerna.' },
      { question: 'Kan jag dela lösenordsskyddade PDF-filer?', answer: 'Du behöver först dekryptera filen med vårt verktyg Dekryptera PDF innan du kan dela den.' },
    ],
  },

  'compress-pdf': {
    title: 'Komprimera PDF',
    metaDescription: 'Minska filstorleken på PDF-filer med bibehållen kvalitet. Kostnadsfritt onlineverktyg för mindre PDF-dokument.',
    keywords: ['komprimera pdf', 'minska pdf-storlek', 'pdf-komprimerare', 'krympa pdf', 'optimera pdf'],
    description: `
      <p>Med Komprimera PDF minskar du filstorleken på dina PDF-dokument samtidigt som läsbarheten och bildkvaliteten hålls på en bra nivå. Det är oumbärligt för e-postbilagor, uppladdningar på webben och för att spara lagringsutrymme.</p>
      <p>Verktyget erbjuder flera komprimeringsnivåer så att du kan balansera filstorlek mot kvalitet. Välj kraftig komprimering för minsta möjliga filstorlek, eller lätt komprimering när hög kvalitet är viktigast.</p>
      <p>All komprimering sker direkt i din webbläsare, så dina dokument lämnar aldrig din enhet.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet du vill komprimera.' },
      { step: 2, title: 'Välj komprimeringsnivå', description: 'Välj önskad nivå: Låg (högst kvalitet), Medel (balanserad) eller Hög (minst filstorlek).' },
      { step: 3, title: 'Komprimera och ladda ner', description: 'Klicka på Komprimera för att minska filstorleken och ladda sedan ner din optimerade PDF.' },
    ],
    useCases: [
      { title: 'E-postbilagor', description: 'Minska PDF-storleken för att hålla dig inom storleksgränser för e-post och skicka snabbare.', icon: 'mail' },
      { title: 'Webbpublicering', description: 'Optimera PDF-filer för nedladdning på webben så att sidor laddar snabbare för besökarna.', icon: 'globe' },
      { title: 'Effektivare lagring', description: 'Komprimera arkiverade dokument för att spara diskutrymme utan att förlora åtkomst till innehållet.', icon: 'hard-drive' },
    ],
    faq: [
      { question: 'Hur mycket kan filstorleken minskas?', answer: 'Resultatet beror på vad PDF-filen innehåller. Bildtunga PDF-filer kan ofta krympas med 50–80 %, medan rena textdokument ger mindre besparing.' },
      { question: 'Påverkas textkvaliteten av komprimeringen?', answer: 'Texten förblir skarp och lättläst på alla komprimeringsnivåer. Det är bara bilder och grafik som komprimeras.' },
      { question: 'Kan jag komprimera flera PDF-filer samtidigt?', answer: 'Ja, du kan ladda upp och komprimera upp till 10 PDF-filer på samma gång.' },
    ],
  },

  'edit-pdf': {
    title: 'Redigera PDF',
    metaDescription: 'Redigera text och bilder direkt i PDF online. Klicka på stycken för direktredigering med löpande textflöde, byt bilder samt sök och ersätt i hela dokumentet.',
    keywords: ['redigera pdf', 'pdf-redigerare', 'redigera pdf-text', 'direktredigering pdf', 'ändra text i pdf'],
    description: `
      <p>Redigera PDF ger dig exakt direktredigering av text och bilder, driven av en WebAssembly-baserad PDFium-motor. Klicka direkt i befintliga stycken och redigera texten precis som i en ordbehandlare, med automatisk radbrytning och textomflöde.</p>
      <p>Finjustera layouten i egenskapspanelen (teckensnittsstorlek, färg, radavstånd, justering), byt ut eller vänd bilder, eller använd sök och ersätt i hela dokumentet. Du kan när som helst växla till det klassiska anteckningsläget om du vill rita på fri hand, lägga till stämplar eller fylla i formulärsignaturer.</p>
      <p>All redigering körs helt lokalt på klientsidan i din webbläsare, vilket ger 100 % integritet och säkerhet för dina filer.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet du vill redigera.' },
      { step: 2, title: 'Klicka för att redigera text direkt', description: 'Klicka eller dubbelklicka på valfritt stycke eller valfri rubrik för att börja redigera med löpande textflöde.' },
      { step: 3, title: 'Formatera och ändra bilder', description: 'Justera typografin i egenskapspanelen, eller högerklicka på bilder för att byta ut eller vända dem.' },
      { step: 4, title: 'Spara och ladda ner', description: 'Klicka på Spara ändringar i det övre högra verktygsfältet för att exportera den uppdaterade PDF-filen.' },
    ],
    useCases: [
      { title: 'Rätta stavfel och detaljer', description: 'Korrigera stavfel, namn, datum eller priser direkt i originaldokumentet utan att behöva öppna källfilen.', icon: 'edit-3' },
      { title: 'Sök och ersätt i hela dokumentet', description: 'Sök efter nyckelord på alla sidor och ersätt dem smidigt direkt i dokumentet.', icon: 'search' },
      { title: 'Uppdatera grafik och logotyper', description: 'Byt ut föråldrade logotyper, diagram eller signaturer mot nyuppladdade bilder.', icon: 'image' },
    ],
    faq: [
      { question: 'Kan jag redigera befintlig text direkt i PDF-filen?', answer: 'Ja! Redigeraren stöder direkt innehållsredigering. Klicka bara på valfritt befintligt textblock eller stycke för att skriva, ta bort och formatera om med automatiskt textflöde.' },
      { question: 'Kan jag fortfarande lägga till anteckningar, stämplar och signaturer?', answer: 'Ja! Använd lägesväxlaren i sidhuvudet när som helst för att byta till klassiskt anteckningsläge med stämplar, frihandsritning och formulär.' },
      { question: 'Förblir mina filer privata och säkra?', answer: 'Absolut. All avkodning, textgruppering, radbrytning och omskrivning av PDF-strömmar sker helt lokalt i din webbläsare via WebAssembly.' },
    ],
  },

  'jpg-to-pdf': {
    title: 'JPG till PDF',
    metaDescription: 'Konvertera JPG-bilder till PDF. Slå ihop flera JPG-filer till ett enda PDF-dokument.',
    keywords: ['jpg till pdf', 'jpeg till pdf', 'konvertera jpg', 'bild till pdf', 'foto till pdf'],
    description: `
      <p>Med JPG till PDF konverterar du snabbt och enkelt JPEG-bilder till PDF-dokument. Oavsett om du har ett enstaka foto eller en hel serie bilder skapar verktyget prydliga, lättdelade PDF-filer.</p>
      <p>Du kan samla flera JPG-filer i en enda PDF, lägga dem i valfri ordning och anpassa både sidstorlek och orientering. Bildkvaliteten bevaras samtidigt som filerna blir smidiga att dela.</p>
      <p>All konvertering sker i din webbläsare, så dina foton förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp JPG-bilder', description: 'Dra och släpp dina JPG-filer eller klicka för att välja bilder från din enhet.' },
      { step: 2, title: 'Ordna och anpassa', description: 'Ändra ordning på bilderna genom att dra dem, och välj sidstorlek och orientering.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa din PDF och ladda ner resultatet.' },
    ],
    useCases: [
      { title: 'Fotoalbum', description: 'Skapa fotoalbum i PDF-format av semesterbilder eller eventfoton som är lätta att dela.', icon: 'image' },
      { title: 'Dokumentskanning', description: 'Gör om mobilfoton av pappersdokument till riktiga PDF-filer.', icon: 'camera' },
      { title: 'Portfoliobyggande', description: 'Samla fotografier eller designprover i en proffsig PDF-portfolio.', icon: 'folder' },
    ],
    faq: [
      { question: 'Hur många bilder kan jag konvertera?', answer: 'Du kan konvertera upp till 100 JPG-bilder till ett och samma PDF-dokument.' },
      { question: 'Bevaras bildkvaliteten?', answer: 'Ja, bilderna bäddas in i originalkvalitet. Du kan även välja att komprimera dem för mindre filstorlek.' },
      { question: 'Kan jag ange olika sidstorlekar för olika bilder?', answer: 'Verktyget använder samma sidstorlek för alla sidor. Varje bild skalas för att passa den valda sidstorleken med bibehållet bildförhållande.' },
    ],
  },

  'sign-pdf': {
    title: 'Signera PDF',
    metaDescription: 'Lägg till elektroniska signaturer i PDF-dokument. Rita, skriv eller ladda upp din signatur.',
    keywords: ['signera pdf', 'elektronisk signatur', 'e-signatur', 'pdf-signatur', 'digital signatur'],
    description: `
      <p>Med Signera PDF lägger du snabbt och säkert till elektroniska signaturer i dina PDF-dokument. Skapa din signatur genom att rita, skriva ditt namn eller ladda upp en bild, och placera den var du vill i dokumentet.</p>
      <p>Du kan lägga in flera signaturer i samma dokument, ändra storlek och placera dem exakt samt spara signaturen för framtida användning. Verktyget passar perfekt för avtal, överenskommelser, blanketter och andra handlingar som behöver undertecknas.</p>
      <p>All signering sker lokalt i din webbläsare, så både dina dokument och din signatur förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet du ska signera.' },
      { step: 2, title: 'Skapa din signatur', description: 'Rita din signatur med mus eller pekskärm, skriv ditt namn för att skapa en signatur eller ladda upp en bild. Du kan också skanna ett foto av en signatur skriven på papper.' },
      { step: 3, title: 'Placera och justera', description: 'Klicka i dokumentet för att placera signaturen och dra sedan för att flytta och ändra storlek efter behov.' },
      { step: 4, title: 'Spara och ladda ner', description: 'Klicka på Spara för att lägga in signaturen och ladda ner den signerade PDF-filen.' },
    ],
    useCases: [
      { title: 'Avtalssignering', description: 'Signera avtal och överenskommelser elektroniskt utan att behöva skriva ut och skanna.', icon: 'file-signature' },
      { title: 'Ifyllning av blanketter', description: 'Lägg till din signatur på ansökningar, samtyckesblanketter och officiella dokument.', icon: 'clipboard' },
      { title: 'Godkännandeflöden', description: 'Signera och godkänn dokument som en del av gransknings- och beslutsprocesser.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Är en elektronisk signatur juridiskt bindande?', answer: 'Elektroniska signaturer är juridiskt erkända i de flesta länder, men vissa dokument kräver särskilda typer av kvalificerade digitala signaturer. Kontrollera vad som gäller i ditt fall.' },
      { question: 'Kan jag spara min signatur till nästa gång?', answer: 'Ja, du kan spara signaturen i webbläsarens lokala lagring så att du snabbt kommer åt den när du ska signera fler dokument.' },
      { question: 'Kan jag lägga till flera signaturer i samma dokument?', answer: 'Ja, du kan lägga till hur många signaturer du vill och placera var och en fritt på valfri sida.' },
    ],
  },

  'crop-pdf': {
    title: 'Beskär PDF',
    metaDescription: 'Beskär PDF-sidor för att ta bort marginaler och oönskade områden. Trimma PDF-dokument med hög precision.',
    keywords: ['beskär pdf', 'trimma pdf', 'ta bort pdf-marginaler', 'ändra storlek på pdf-sidor', 'pdf-beskärare'],
    description: `
      <p>Med Beskär PDF kan du trimma marginaler och ta bort oönskade områden från dina PDF-sidor. Det är praktiskt när du vill rensa bort överflödiga vita ytor, lyfta fram ett visst innehåll eller ge alla sidor samma format.</p>
      <p>Du kan beskära alla sidor likadant eller justera varje sida för sig. Det visuella gränssnittet visar exakt vad som sparas, så att resultatet blir helt rätt direkt.</p>
      <p>All beskärning sker lokalt i din webbläsare, vilket håller dina dokument privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet du vill beskära.' },
      { step: 2, title: 'Ange beskärningsområde', description: 'Dra i beskärningshandtagen för att markera området du vill behålla, eller ange exakta mått.' },
      { step: 3, title: 'Tillämpa på sidor', description: 'Välj om beskärningen ska gälla alla sidor eller bara utvalda sidor.' },
      { step: 4, title: 'Beskär och ladda ner', description: 'Klicka på Beskär för att spara ändringarna och ladda ner din beskurna PDF.' },
    ],
    useCases: [
      { title: 'Ta bort marginaler', description: 'Skär bort breda marginaler från skannade dokument eller PDF-filer med stora kanter.', icon: 'maximize-2' },
      { title: 'Fokusera på innehållet', description: 'Beskär för att lyfta fram ett visst område och ta bort sidhuvuden, sidfötter eller sidofält.', icon: 'target' },
      { title: 'Enhetliga sidor', description: 'Ge alla sidor samma format genom att beskära dem till enhetliga mått.', icon: 'square' },
    ],
    faq: [
      { question: 'Tar beskärningen bort innehållet permanent?', answer: 'Ja, beskärningen tar bort innehållet utanför beskärningsområdet. Se därför till att spara en kopia av originalfilen.' },
      { question: 'Kan jag beskära olika sidor på olika sätt?', answer: 'Ja, du kan ange olika beskärningsinställningar för enskilda sidor eller grupper av sidor.' },
      { question: 'Påverkar beskärningen textkvaliteten?', answer: 'Nej, beskärningen tar bara bort ytor utanför ramen. Det kvarvarande innehållet behåller sin originalkvalitet.' },
    ],
  },

  'extract-pages': {
    title: 'Extrahera sidor',
    metaDescription: 'Extrahera specifika sidor från PDF-filer. Markera och spara enskilda sidor som nya dokument.',
    keywords: ['extrahera pdf-sidor', 'spara pdf-sidor', 'kopiera pdf-sidor', 'plocka ut sidor ur pdf'],
    description: `
      <p>Med Extrahera sidor kan du markera och spara utvalda sidor från ett PDF-dokument som nya filer. Det är perfekt när du vill plocka ut relevanta avsnitt, skapa utdrag eller separera sammanslagna dokument.</p>
      <p>Du kan extrahera enstaka sidor, sidintervall eller flera sidor som inte ligger i följd. Den visuella förhandsvisningen gör det enkelt att hitta och välja exakt de sidor du behöver.</p>
      <p>All extrahering sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet du vill extrahera sidor från.' },
      { step: 2, title: 'Välj sidor', description: 'Klicka på sidornas miniatyrbilder för att markera dem, eller skriv in sidnummer och intervall i inmatningsfältet.' },
      { step: 3, title: 'Extrahera och ladda ner', description: 'Klicka på Extrahera för att skapa en ny PDF med de valda sidorna och ladda ner den.' },
    ],
    useCases: [
      { title: 'Skapa utdrag', description: 'Plocka ut relevanta sidor från rapporter eller böcker för att skapa korta referensdokument.', icon: 'file-minus' },
      { title: 'Dela utvalt innehåll', description: 'Extrahera bara de sidor som mottagaren behöver i stället för att skicka hela dokumentet.', icon: 'share-2' },
      { title: 'Arkivera viktiga sidor', description: 'Plocka ut och spara nyckelsidor från dokument för långsiktig arkivering.', icon: 'archive' },
    ],
    faq: [
      { question: 'Kan jag extrahera sidor som inte ligger i följd?', answer: 'Ja, du kan välja valfri kombination av sidor, både sammanhängande och utspridda i dokumentet.' },
      { question: 'Behålls bokmärken?', answer: 'Bokmärken som pekar till de extraherade sidorna bevaras i det nya dokumentet.' },
      { question: 'Kan jag extrahera sidor från flera PDF-filer samtidigt?', answer: 'Det här verktyget arbetar med en PDF i taget. Om du vill kombinera sidor från flera PDF-filer använder du verktyget Slå ihop PDF.' },
    ],
  },

  'organize-pdf': {
    title: 'Organisera PDF',
    metaDescription: 'Ändra sidordning, duplicera och ta bort sidor i PDF. Dra och släpp för att strukturera om dina dokument.',
    keywords: ['organisera pdf', 'ändra sidordning pdf', 'möblera om pdf', 'hantera pdf-sidor'],
    description: `
      <p>Organisera PDF erbjuder ett smidigt dra-och-släpp-gränssnitt för att ordna om sidorna i dina PDF-dokument. Flytta sidor, duplicera viktiga avsnitt eller ta bort oönskade sidor på några sekunder.</p>
      <p>Tydliga miniatyrbilder gör det enkelt att se vad varje sida innehåller och lägga dem i exakt rätt ordning. Perfekt när du vill strukturera om dokument, bygga egna sidföljder eller städa upp skannade filer.</p>
      <p>All organisering sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet du vill organisera.' },
      { step: 2, title: 'Ordna om sidorna', description: 'Dra miniatyrbilderna för att ändra ordning. Använd knapparna på respektive sida för att duplicera eller ta bort den.' },
      { step: 3, title: 'Spara och ladda ner', description: 'Klicka på Spara för att verkställa ändringarna och ladda ner den omorganiserade PDF-filen.' },
    ],
    useCases: [
      { title: 'Rätta till sidordningen', description: 'Korrigera ordningen på sidor som skannats eller slagits ihop i fel följd.', icon: 'arrow-up-down' },
      { title: 'Skapa egen ordning', description: 'Lägg sidor i en skräddarsydd följd för presentationer eller rapporter.', icon: 'list' },
      { title: 'Ta bort oönskade sidor', description: 'Radera tomma sidor, dubbletter eller oväsentligt innehåll ur dokument.', icon: 'trash-2' },
    ],
    faq: [
      { question: 'Kan jag duplicera sidor?', answer: 'Ja, du kan duplicera vilken sida som helst och placera kopian var du vill i dokumentet.' },
      { question: 'Finns det en ångrafunktion?', answer: 'Ja, du kan ångra och göra om ändringar. Du kan också återställa till ursprungsordningen när som helst.' },
      { question: 'Kan jag organisera flera PDF-filer tillsammans?', answer: 'Det här verktyget hanterar en PDF åt gången. Vill du kombinera och organisera flera PDF-filer slår du först ihop dem med Slå ihop PDF.' },
    ],
  },

  'delete-pages': {
    title: 'Ta bort sidor',
    metaDescription: 'Ta bort oönskade sidor från PDF-filer. Markera och radera enskilda sidor enkelt.',
    keywords: ['ta bort pdf-sidor', 'radera pdf-sidor', 'ta bort sidor ur pdf', 'rensa pdf'],
    description: `
      <p>Med Ta bort sidor rensar du snabbt och enkelt bort oönskade sidor ur dina PDF-dokument. Oavsett om det gäller tomma sidor, inaktuellt innehåll eller känslig information gör verktyget jobbet smidigt.</p>
      <p>Miniatyrbilderna hjälper dig att se exakt vilka sidor som ska tas bort. Du kan radera en enskild sida eller flera sidor samtidigt.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet du vill ta bort sidor ur.' },
      { step: 2, title: 'Markera sidor att ta bort', description: 'Klicka på sidornas miniatyrbilder för att markera dem för borttagning, eller skriv in sidnumren i fältet.' },
      { step: 3, title: 'Ta bort och ladda ner', description: 'Klicka på Ta bort för att radera de markerade sidorna och ladda ner din uppdaterade PDF.' },
    ],
    useCases: [
      { title: 'Ta bort tomma sidor', description: 'Städa upp dokument genom att rensa bort tomma sidor som råkat komma med.', icon: 'file-x' },
      { title: 'Ta bort känsligt innehåll', description: 'Radera sidor som innehåller konfidentiella uppgifter innan du delar dokumentet.', icon: 'shield' },
      { title: 'Strama upp dokument', description: 'Ta bort inaktuella eller oväsentliga sidor för att få mer fokuserade dokument.', icon: 'filter' },
    ],
    faq: [
      { question: 'Kan jag återskapa borttagna sidor?', answer: 'Borttagningen är permanent i den skapade filen. Spara en säkerhetskopia av originaldokumentet om du kan behöva sidorna senare.' },
      { question: 'Kan jag ta bort flera sidor samtidigt?', answer: 'Ja, du kan markera och ta bort flera sidor på en gång.' },
      { question: 'Påverkas bokmärken när sidor tas bort?', answer: 'Bokmärken som pekar till borttagna sidor tas bort, medan bokmärken till kvarvarande sidor behålls.' },
    ],
  },


  // ==================== REDIGERA OCH ANTECKNA ====================
  'bookmark': {
    title: 'Redigera bokmärken',
    metaDescription: 'Lägg till, redigera och hantera bokmärken i PDF. Skapa en tydlig navigeringsstruktur för dina dokument.',
    keywords: ['pdf-bokmärken', 'redigera bokmärken', 'lägg till bokmärken', 'pdf-navigering', 'innehållsstruktur'],
    description: `
      <p>Med Redigera bokmärken kan du skapa, ändra och organisera bokmärken i dina PDF-dokument. Bokmärken ger snabb navigering till olika avsnitt och gör långa dokument betydligt lättare att använda.</p>
      <p>Du kan lägga till nya bokmärken, redigera befintliga, ordna om bokmärkeshierarkin eller importera bokmärken från externa filer. Ett oumbärligt verktyg för proffsiga och lättnavigerade dokument.</p>
      <p>All redigering sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet du vill redigera.' },
      { step: 2, title: 'Hantera bokmärken', description: 'Lägg till nya bokmärken, redigera befintliga eller dra dem för att ändra hierarkin.' },
      { step: 3, title: 'Spara och ladda ner', description: 'Klicka på Spara för att verkställa ändringarna och ladda ner PDF-filen med uppdaterade bokmärken.' },
    ],
    useCases: [
      { title: 'Skapa navigering', description: 'Lägg till bokmärken i långa dokument så att läsaren snabbt hittar rätt avsnitt.', icon: 'navigation' },
      { title: 'Organisera kapitel', description: 'Bygg en hierarkisk bokmärkesstruktur som speglar dokumentets kapitelindelning.', icon: 'book-open' },
      { title: 'Öka tillgängligheten', description: 'Lägg till bokmärken för att göra dokument mer tillgängliga och användarvänliga.', icon: 'accessibility' },
    ],
    faq: [
      { question: 'Kan jag skapa kapslade bokmärken?', answer: 'Ja, du kan bygga en hierarkisk struktur med överordnade och underordnade bokmärken.' },
      { question: 'Kan jag importera bokmärken från en fil?', answer: 'Ja, du kan importera bokmärkesstrukturer från JSON- eller textfiler.' },
      { question: 'Fungerar bokmärkena i alla PDF-läsare?', answer: 'Ja, bokmärken är en standardfunktion i PDF-formatet som stöds av alla större PDF-läsare.' },
    ],
  },

  'table-of-contents': {
    title: 'Innehållsförteckning',
    metaDescription: 'Skapa en innehållsförteckning för din PDF. Generera klickbar navigering direkt från bokmärken.',
    keywords: ['pdf innehållsförteckning', 'skapa innehållsförteckning', 'pdf-register', 'dokumentnavigering'],
    description: `
      <p>Innehållsförteckning skapar en klickbar översiktssida för dina PDF-dokument. Innehållsförteckningen kan genereras automatiskt från befintliga bokmärken eller byggas med egna poster, så att läsaren får både överblick och snabb navigering.</p>
      <p>Anpassa utseendet med olika stilar, teckensnitt och layouter. Varje post i innehållsförteckningen blir en klickbar länk som hoppar direkt till rätt sida.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet.' },
      { step: 2, title: 'Anpassa innehållsförteckningen', description: 'Välj att generera från bokmärken eller lägg till egna poster, och välj stil samt placering.' },
      { step: 3, title: 'Skapa och ladda ner', description: 'Klicka på Generera för att infoga innehållsförteckningen och ladda ner din uppdaterade PDF.' },
    ],
    useCases: [
      { title: 'Akademiska uppsatser', description: 'Lägg till en snygg innehållsförteckning i examensarbeten, avhandlingar och forskningsrapporter.', icon: 'graduation-cap' },
      { title: 'Affärsrapporter', description: 'Skapa lättnavigerade rapporter med tydliga avsnittslistor för beslutsfattare.', icon: 'bar-chart' },
      { title: 'Användarmanualer', description: 'Generera överskådliga innehållsförteckningar för teknisk dokumentation och handböcker.', icon: 'book' },
    ],
    faq: [
      { question: 'Kan jag anpassa utseendet på innehållsförteckningen?', answer: 'Ja, du kan välja mellan olika stilar, teckensnitt och layouter.' },
      { question: 'Var infogas innehållsförteckningen?', answer: 'Som standard infogas den i början av dokumentet, men du kan välja en annan placering.' },
      { question: 'Är posterna i innehållsförteckningen klickbara?', answer: 'Ja, varje post är en klickbar länk som tar dig direkt till motsvarande sida.' },
    ],
  },

  'page-numbers': {
    title: 'Sidnummer',
    metaDescription: 'Lägg till sidnummer i PDF-dokument. Anpassa placering, format och startnummer.',
    keywords: ['lägg till sidnummer', 'pdf sidnummer', 'numrera pdf-sidor', 'paginering pdf'],
    description: `
      <p>Med Sidnummer lägger du enkelt till anpassningsbar sidnumrering i dina PDF-dokument. Välj mellan olika format, placeringar och stilar så att numreringen passar dokumentets utformning.</p>
      <p>Du kan välja startnummer, hoppa över utvalda sidor och använda olika nummerformat (1, 2, 3 eller i, ii, iii). Perfekt för att ge dokument en tydlig och proffsig paginering.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet.' },
      { step: 2, title: 'Anpassa numreringen', description: 'Välj placering, format, startnummer och vilka sidor som ska numreras.' },
      { step: 3, title: 'Verkställ och ladda ner', description: 'Klicka på Verkställ för att lägga in sidnummer och ladda ner din uppdaterade PDF.' },
    ],
    useCases: [
      { title: 'Affärsdokument', description: 'Lägg till sidnummer i rapporter, offerter och andra arbetsdokument.', icon: 'file-text' },
      { title: 'Akademiska arbeten', description: 'Numrera sidor i enlighet med akademiska formateringskrav.', icon: 'graduation-cap' },
      { title: 'Juridiska handlingar', description: 'Lägg till tydlig paginering i avtal och inlagor.', icon: 'scale' },
    ],
    faq: [
      { question: 'Kan jag hoppa över första sidan?', answer: 'Ja, du kan ange vilka sidor som ska numreras och vilka som ska hoppas över, till exempel försättsblad och titelsidor.' },
      { question: 'Vilka nummerformat finns tillgängliga?', answer: 'Du kan använda arabiska siffror (1, 2, 3), romerska siffror (i, ii, iii eller I, II, III) eller bokstäver (a, b, c).' },
      { question: 'Kan jag använda formatet "Sida X av Y"?', answer: 'Ja, du kan ta med det totala antalet sidor i sidnumreringen.' },
    ],
  },

  'add-watermark': {
    title: 'Vattenstämpla PDF',
    metaDescription: 'Lägg till text- eller bildvattenstämplar i PDF-filer. Skydda och profilera dina dokument.',
    keywords: ['vattenstämpla pdf', 'lägg till vattenstämpel', 'pdf-vattenstämpel', 'stämpla pdf', 'skydda pdf'],
    description: `
      <p>Med Vattenstämpla PDF kan du placera text- eller bildvattenstämplar på dina PDF-dokument. Vattenstämplar är idealiska för att markera dokumentstatus (Utkast, Konfidentiellt), lägga till avsändare eller motverka obehörig kopiering.</p>
      <p>Anpassa vattenstämpelns placering, storlek, opacitet, rotation och färg. Tillämpa den på alla sidor eller bara utvalda sidor. Verktyget stöder både textvattenstämplar och bildvattenstämplar.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet.' },
      { step: 2, title: 'Skapa vattenstämpel', description: 'Skriv en text eller ladda upp en bild till din vattenstämpel. Justera placering, storlek, opacitet och rotation.' },
      { step: 3, title: 'Verkställ och ladda ner', description: 'Klicka på Verkställ för att lägga till vattenstämpeln och ladda ner din uppdaterade PDF.' },
    ],
    useCases: [
      { title: 'Dokumentskydd', description: 'Lägg till vattenstämplar som "Konfidentiellt" eller "Utkast" för att visa dokumentets status.', icon: 'shield' },
      { title: 'Profilera dokument', description: 'Infoga företagslogotyp eller företagsnamn på officiella dokument.', icon: 'award' },
      { title: 'Upphovsrättsmärkning', description: 'Lägg till upphovsrättsinformation för att skydda immateriella rättigheter.', icon: 'copyright' },
    ],
    faq: [
      { question: 'Kan jag använda en bild som vattenstämpel?', answer: 'Ja, du kan ladda upp PNG-, JPG- eller SVG-bilder och använda dem som vattenstämplar.' },
      { question: 'Kan jag göra vattenstämpeln halvgenomskinlig?', answer: 'Ja, du kan justera opaciteten steglöst från helt genomskinlig till helt täckande.' },
      { question: 'Kan jag lägga olika vattenstämplar på olika sidor?', answer: 'Verktyget lägger samma vattenstämpel på de valda sidorna. Vill du ha olika vattenstämplar kör du verktyget flera gånger för olika sidval.' },
    ],
  },

  'header-footer': {
    title: 'Sidhuvud och sidfot',
    metaDescription: 'Lägg till sidhuvud och sidfot i PDF-dokument. Infoga sidnummer, datum och egen text.',
    keywords: ['pdf sidhuvud', 'pdf sidfot', 'lägg till sidhuvud och sidfot', 'brevpapper pdf'],
    description: `
      <p>Med Sidhuvud och sidfot lägger du enkelt till anpassningsbara sidhuvuden och sidfötter i dina PDF-dokument. Infoga sidnummer, datum, dokumenttitlar eller valfri text längst upp eller längst ner på sidorna.</p>
      <p>Placera innehållet till vänster, i mitten eller till höger. Vid behov kan du ange olika innehåll för udda och jämna sidor. Perfekt för att ge rapporter och handlingar ett enhetligt och proffsigt uttryck.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet.' },
      { step: 2, title: 'Konfigurera sidhuvud och sidfot', description: 'Skriv in text för sidhuvud och sidfot. Lägg till sidnummer, datum eller egen text.' },
      { step: 3, title: 'Verkställ och ladda ner', description: 'Klicka på Verkställ för att infoga sidhuvud och sidfot och ladda ner din uppdaterade PDF.' },
    ],
    useCases: [
      { title: 'Företagsdokument', description: 'Lägg till företagsnamn och sidnummer i rapporter och officiella dokument.', icon: 'briefcase' },
      { title: 'Juridiska handlingar', description: 'Infoga målnummer, datum och sidhänvisningar i avtal och inlagor.', icon: 'scale' },
      { title: 'Akademiska texter', description: 'Lägg till löpande sidhuvuden med uppsatstitel och författarnamn.', icon: 'graduation-cap' },
    ],
    faq: [
      { question: 'Kan jag ha olika sidhuvuden på udda och jämna sidor?', answer: 'Ja, du kan ställa in olika innehåll för udda och jämna sidor.' },
      { question: 'Kan jag infoga dagens datum automatiskt?', answer: 'Ja, du kan infoga dynamiska datumfält som visar aktuellt datum.' },
      { question: 'Kan jag hoppa över sidhuvud och sidfot på vissa sidor?', answer: 'Ja, du kan välja vilka sidor som ska få sidhuvud och sidfot och vilka som ska lämnas utan.' },
    ],
  },

  'invert-colors': {
    title: 'Invertera färger',
    metaDescription: 'Invertera färgerna i en PDF för läsning i mörkt läge. Konvertera dokument till negativa färger.',
    keywords: ['invertera färger pdf', 'pdf mörkt läge', 'negativ pdf', 'vänd färger pdf'],
    description: `
      <p>Invertera färger vänder färgerna i dina PDF-dokument och skapar en negativ färgbild. Det är särskilt användbart för att skapa mörka versioner av dokument som är behagligare att läsa i svagt ljus.</p>
      <p>Verktyget kan invertera alla färger eller behålla vissa element som bilder oförändrade. Perfekt för att minska påfrestningen på ögonen när du läser på kvällen.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet.' },
      { step: 2, title: 'Anpassa inställningar', description: 'Välj om allt innehåll ska inverteras eller om bilder ska bevaras.' },
      { step: 3, title: 'Invertera och ladda ner', description: 'Klicka på Invertera för att bearbeta dokumentet och ladda ner resultatet.' },
    ],
    useCases: [
      { title: 'Kvällsläsning', description: 'Skapa versioner i mörkt läge för bekvämare läsning i mörker.', icon: 'moon' },
      { title: 'Skona ögonen', description: 'Invertera ljusa dokument för att minska ögontrötthet vid längre läspass.', icon: 'eye' },
      { title: 'Spara bläck vid utskrift', description: 'Invertera dokument med mörk bakgrund för att spara bläck vid utkastutskrifter.', icon: 'printer' },
    ],
    faq: [
      { question: 'Inverteras bilder också?', answer: 'Som standard ja, men du kan välja att bevara originalbilderna och bara invertera text och bakgrunder.' },
      { question: 'Kan jag invertera enbart vissa sidor?', answer: 'Ja, du kan välja vilka sidor som ska inverteras.' },
      { question: 'Går det att återställa inverteringen?', answer: 'Du kan invertera dokumentet en gång till för att komma tillbaka nära ursprungsfärgerna.' },
    ],
  },

  'background-color': {
    title: 'Bakgrundsfärg',
    metaDescription: 'Ändra bakgrundsfärg på PDF-sidor. Lägg till färgade bakgrunder i dina dokument.',
    keywords: ['pdf bakgrundsfärg', 'ändra bakgrund pdf', 'färgad pdf', 'sidfärg pdf'],
    description: `
      <p>Med Bakgrundsfärg kan du ändra eller lägga till en bakgrundsfärg på dina PDF-sidor. Det kan förbättra läsbarheten, ge dokumentet mer karaktär eller anpassa det till din grafiska profil.</p>
      <p>Välj valfri färg och tillämpa den på alla sidor eller utvalda sidor. Verktyget behåller allt befintligt innehåll och lägger bakgrunden som ett lager bakom text och grafik.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet.' },
      { step: 2, title: 'Välj färg', description: 'Välj en bakgrundsfärg med färgväljaren eller ange en hexkod.' },
      { step: 3, title: 'Verkställ och ladda ner', description: 'Klicka på Verkställ för att lägga till bakgrunden och ladda ner din uppdaterade PDF.' },
    ],
    useCases: [
      { title: 'Förbättra läsbarheten', description: 'Lägg till en mjuk gräddvit eller sepiafärgad bakgrund som är skonsammare för ögonen.', icon: 'eye' },
      { title: 'Grafisk profil', description: 'Använd dina profilfärger som bakgrund i marknadsföringsmaterial.', icon: 'palette' },
      { title: 'Skilj avsnitt åt', description: 'Använd olika bakgrundsfärger för att tydligt markera olika delar i ett dokument.', icon: 'layers' },
    ],
    faq: [
      { question: 'Täcker bakgrundsfärgen befintligt innehåll?', answer: 'Nej, bakgrunden läggs bakom befintligt innehåll så att all text och alla bilder förblir synliga.' },
      { question: 'Kan jag använda olika färger på olika sidor?', answer: 'För att få olika färger på olika sidor bearbetar du dokumentet i flera omgångar med olika sidval.' },
      { question: 'Kan jag ta bort en befintlig bakgrund?', answer: 'Det här verktyget lägger till bakgrunder. Om du vill ta bort en befintlig bakgrund kan du i stället använda Redigera PDF.' },
    ],
  },

  'text-color': {
    title: 'Ändra textfärg',
    metaDescription: 'Ändra textfärg i PDF-dokument. Byt färg på all text i filen.',
    keywords: ['ändra textfärg pdf', 'pdf textfärg', 'byt färg på text i pdf', 'färga om pdf-text'],
    description: `
      <p>Med Ändra textfärg kan du byta färg på texten i dina PDF-dokument. Det är användbart för att förbättra kontrasten, följa en grafisk profil eller ta fram visuella varianter av ett dokument.</p>
      <p>Välj en ny färg och tillämpa den på all text i dokumentet. Verktyget ändrar textelementen medan bilder och övrigt innehåll bevaras oförändrade.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet.' },
      { step: 2, title: 'Välj färg', description: 'Välj en ny textfärg med färgväljaren eller ange en hexkod.' },
      { step: 3, title: 'Verkställ och ladda ner', description: 'Klicka på Verkställ för att ändra textfärgen och ladda ner din uppdaterade PDF.' },
    ],
    useCases: [
      { title: 'Förbättra kontrasten', description: 'Byt textfärg för tydligare läsbarhet mot bakgrunden.', icon: 'contrast' },
      { title: 'Enhetlig profil', description: 'Uppdatera textfärger så att de följer din grafiska profil.', icon: 'palette' },
      { title: 'Tillgänglighet', description: 'Anpassa textfärger för att uppfylla kontrastkrav för tillgänglighet.', icon: 'accessibility' },
    ],
    faq: [
      { question: 'Ändras all text i dokumentet?', answer: 'Ja, verktyget ändrar färgen på alla textelement i dokumentet.' },
      { question: 'Kan jag ändra färg på bara utvald text?', answer: 'Det här verktyget ändrar all text. För att ändra utvalda partier använder du verktyget Redigera PDF.' },
      { question: 'Bevaras textformatering som fetstil och kursiv?', answer: 'Ja, all textformatering behålls — det är bara färgen som ändras.' },
    ],
  },

  'add-stamps': {
    title: 'Lägg till stämplar',
    metaDescription: 'Lägg till stämplar i PDF-dokument. Använd förinställda eller egna stämplar för godkännande, granskning med mera.',
    keywords: ['pdf-stämplar', 'lägg till stämpel', 'godkännandestämpel', 'stämpla pdf'],
    description: `
      <p>Med Lägg till stämplar placerar du enkelt stämpelbilder på dina PDF-dokument. Använd färdiga stämplar som "Godkänd", "Avvisad" och "Utkast", eller ladda upp egna stämpelbilder.</p>
      <p>Placera stämplarna var som helst på sidan, ändra storlek och lägg till dem på en eller flera sidor. Perfekt för dokumentflöden, godkännanden och statusmarkeringar.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet.' },
      { step: 2, title: 'Välj stämpel', description: 'Välj en förinställd stämpel eller ladda upp en egen stämpelbild.' },
      { step: 3, title: 'Placera och verkställ', description: 'Klicka för att placera stämpeln, justera läge och storlek och ladda sedan ner filen.' },
    ],
    useCases: [
      { title: 'Dokumentgodkännande', description: 'Lägg till stämplar som "Godkänd" eller "Avvisad" i granskningsflöden.', icon: 'check-circle' },
      { title: 'Statusmarkering', description: 'Märk dokument som "Utkast", "Slutversion" eller "Konfidentiellt".', icon: 'tag' },
      { title: 'Kvalitetskontroll', description: 'Sätt kontrollstämplar för att visa att granskning eller besiktning är klar.', icon: 'clipboard-check' },
    ],
    faq: [
      { question: 'Vilka förinställda stämplar finns?', answer: 'Det finns bland annat stämplar för Godkänd, Avvisad, Utkast, Slutversion, Konfidentiellt och Kopia.' },
      { question: 'Kan jag ladda upp egna stämplar?', answer: 'Ja, du kan ladda upp PNG- eller JPG-bilder och använda dem som egna stämplar.' },
      { question: 'Kan jag lägga till flera stämplar i samma dokument?', answer: 'Ja, du kan lägga till flera stämplar och placera var och en fritt på valfri sida.' },
    ],
  },

  'remove-annotations': {
    title: 'Ta bort anteckningar',
    metaDescription: 'Ta bort anteckningar från PDF-filer. Radera kommentarer, överstrykningar och markeringar.',
    keywords: ['ta bort pdf-anteckningar', 'radera kommentarer pdf', 'ta bort överstrykningar', 'rensa pdf'],
    description: `
      <p>Ta bort anteckningar rensar bort kommentarer, överstrykningar, kommentarsnotiser och andra markeringar från dina PDF-dokument. På så sätt får du en ren version av dokumentet utan granskningsanteckningar.</p>
      <p>Du kan ta bort alla anteckningar eller välja ut enskilda typer. Perfekt för att ta fram slutversioner av granskade dokument eller rensa bort känsliga kommentarer.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet.' },
      { step: 2, title: 'Välj anteckningstyper', description: 'Välj vilka typer av anteckningar som ska tas bort: kommentarer, överstrykningar, länkar med mera.' },
      { step: 3, title: 'Ta bort och ladda ner', description: 'Klicka på Ta bort för att rensa anteckningarna och ladda ner den rena PDF-filen.' },
    ],
    useCases: [
      { title: 'Slutför dokument', description: 'Ta bort granskningskommentarer och markeringar innan slutversionen publiceras.', icon: 'file-check' },
      { title: 'Skydda integriteten', description: 'Rensa bort kommentarer som kan innehålla känsliga uppgifter innan filen delas.', icon: 'shield' },
      { title: 'Ren delning', description: 'Skapa rena kopior av kommenterade dokument inför utskick och distribution.', icon: 'copy' },
    ],
    faq: [
      { question: 'Vilka typer av anteckningar kan tas bort?', answer: 'Kommentarer, överstrykningar, understrykningar, genomstrykningar, kommentarsnotiser, stämplar och länkar kan tas bort.' },
      { question: 'Kan jag behålla vissa anteckningar?', answer: 'Ja, du kan välja exakt vilka typer av anteckningar som ska tas bort och vilka som ska sparas.' },
      { question: 'Går åtgärden att ångra?', answer: 'Nej, borttagning av anteckningar är permanent i den sparade filen. Behåll en kopia av originalet vid behov.' },
    ],
  },

  'form-filler': {
    title: 'Fyll i formulär',
    metaDescription: 'Fyll i PDF-formulär direkt online. Slutför interaktiva PDF-blanketter utan att skriva ut.',
    keywords: ['fyll i pdf-formulär', 'pdf-formulär', 'fyll i blankett online', 'interaktiv pdf'],
    description: `
      <p>Med Fyll i formulär kan du fylla i interaktiva PDF-formulär direkt i din webbläsare. Skriv i textfält, kryssa i rutor, välj alternativ och lägg till signaturer utan att skriva ut dokumentet.</p>
      <p>Verktyget stöder både vanliga PDF-formulär och XFA-formulär. Dina ifyllda uppgifter sparas i filen, och du kan även platta ut formuläret så att fälten inte längre går att ändra.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina formuläruppgifter förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp ditt PDF-formulär', description: 'Dra och släpp ditt PDF-formulär eller klicka för att välja filen.' },
      { step: 2, title: 'Fyll i formuläret', description: 'Klicka på formulärfälten för att skriva text, markera kryssrutor eller välja alternativ.' },
      { step: 3, title: 'Spara och ladda ner', description: 'Klicka på Spara för att bevara dina uppgifter och ladda ner det ifyllda formuläret.' },
    ],
    useCases: [
      { title: 'Ansökningsblanketter', description: 'Fyll i jobbansökningar, tillståndsansökningar och anmälningsblanketter.', icon: 'clipboard' },
      { title: 'Deklarations- och ekonomiblanketter', description: 'Fyll i skattehandlingar och ekonomiska blanketter digitalt.', icon: 'file-text' },
      { title: 'Avtal', description: 'Komplettera avtalsblanketter med dina uppgifter innan de signeras.', icon: 'file-signature' },
    ],
    faq: [
      { question: 'Kan jag spara ett halvfärdigt formulär?', answer: 'Ja, du kan spara ett delvis ifyllt formulär och fortsätta fylla i det senare.' },
      { question: 'Vad innebär det att platta ut ett formulär?', answer: 'Utplattning gör om formulärfälten till statiskt innehåll så att uppgifterna inte längre kan redigeras.' },
      { question: 'Stöds XFA-formulär?', answer: 'Ja, verktyget stöder både vanliga AcroForm-formulär och XFA-formulär.' },
    ],
  },

  'form-creator': {
    title: 'Skapa formulär',
    metaDescription: 'Skapa ifyllningsbara PDF-formulär. Lägg till textfält, kryssrutor och rullgardinsmenyer i dina dokument.',
    keywords: ['skapa pdf-formulär', 'ifyllningsbar pdf', 'lägg till formulärfält', 'pdf-blankett'],
    description: `
      <p>Skapa formulär förvandlar statiska PDF-dokument till interaktiva, ifyllningsbara blanketter. Lägg till textfält, kryssrutor, alternativknappar, rullgardinsmenyer och annat för att bygga proffsiga formulär.</p>
      <p>Dra och släpp formulärelement på dokumentet, anpassa fältegenskaper och skapa blanketter som kan fyllas i digitalt. Perfekt för ansökningar, enkäter och datainsamling.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet du vill göra om till ett formulär.' },
      { step: 2, title: 'Lägg till formulärfält', description: 'Välj fälttyper i verktygsfältet och klicka på sidan för att placera dem i dokumentet.' },
      { step: 3, title: 'Konfigurera och spara', description: 'Ange fältegenskaper, spara och ladda ner ditt ifyllningsbara PDF-formulär.' },
    ],
    useCases: [
      { title: 'Ansökningsformulär', description: 'Skapa ifyllningsbara jobbansökningar, medlemsansökningar och anmälningar.', icon: 'user-plus' },
      { title: 'Enkäter', description: 'Bygg interaktiva enkäter och frågeformulär för smidig insamling av svar.', icon: 'clipboard-list' },
      { title: 'Beställningsblanketter', description: 'Skapa beställningsformulär med antalsfält och kryssrutor.', icon: 'shopping-cart' },
    ],
    faq: [
      { question: 'Vilka fälttyper kan jag lägga till?', answer: 'Textfält, kryssrutor, alternativknappar, rullgardinsmenyer, datumväljare och signaturfält.' },
      { question: 'Kan jag göra fält obligatoriska?', answer: 'Ja, du kan markera fält som obligatoriska och lägga till valideringsregler.' },
      { question: 'Kan jag lägga till beräkningar?', answer: 'Grundläggande beräkningar som summa och medelvärde kan läggas till i numeriska fält.' },
    ],
  },

  'remove-blank-pages': {
    title: 'Ta bort tomma sidor',
    metaDescription: 'Identifiera och ta bort tomma sidor ur PDF-dokument automatiskt.',
    keywords: ['ta bort tomma sidor', 'radera tomma sidor pdf', 'rensa pdf', 'tomma sidor pdf'],
    description: `
      <p>Ta bort tomma sidor hittar och rensar automatiskt bort blanka sidor ur dina PDF-dokument. Det är praktiskt när du vill städa upp skannade dokument, ta bort skiljeblad eller rensa ut tomma sidor som råkat komma med.</p>
      <p>Verktyget analyserar sidornas innehåll för att hitta verkligt tomma sidor utan att ta bort sidor med sparsamt innehåll. Du kan själv justera känslighetströskeln för vad som räknas som tomt.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja dokumentet.' },
      { step: 2, title: 'Justera tröskelvärde', description: 'Anpassa känsligheten för tomsidesdetektering vid behov (standardvärdet passar de flesta dokument).' },
      { step: 3, title: 'Ta bort och ladda ner', description: 'Klicka på Ta bort för att radera de tomma sidorna och ladda ner den rensade PDF-filen.' },
    ],
    useCases: [
      { title: 'Städa skannade dokument', description: 'Ta bort tomma baksidor och blanka ark från skannade dokumentbuntar.', icon: 'scan' },
      { title: 'Ta bort skiljeblad', description: 'Radera tomma avdelningssidor från sammanslagna dokument.', icon: 'minus' },
      { title: 'Minska filstorleken', description: 'Ta bort onödiga blanka sidor för att göra dokumentet mer kompakt.', icon: 'minimize-2' },
    ],
    faq: [
      { question: 'Hur fungerar identifieringen av tomma sidor?', answer: 'Verktyget analyserar sidinnehållet och markerar sidor som saknar eller har minimalt synligt innehåll som tomma.' },
      { question: 'Kan jag förhandsgranska vilka sidor som tas bort?', answer: 'Ja, identifierade tomma sidor markeras så att du kan granska dem innan de tas bort.' },
      { question: 'Vad händer om en sida bara har sidhuvud eller sidfot?', answer: 'Du kan justera tröskelvärdet för att styra om sidor med mycket lite innehåll ska räknas som tomma.' },
    ],
  },

  // ==================== KONVERTERA TILL PDF ====================
  'image-to-pdf': {
    title: 'Bild till PDF',
    metaDescription: 'Konvertera valfri bild till PDF. Stöd för JPG, PNG, WebP, BMP, TIFF, SVG och HEIC.',
    keywords: ['bild till pdf', 'konvertera bild till pdf', 'foto till pdf', 'bilder till pdf'],
    description: `
      <p>Bild till PDF konverterar bilder i alla vanliga format till PDF-dokument. Tack vare stöd för JPG, PNG, WebP, BMP, TIFF, SVG och HEIC fungerar det som en universell bildkonverterare.</p>
      <p>Samla flera bilder i en enda PDF, ändra ordningen som du vill och välj sidstorlek samt orientering. Perfekt för fotoalbum, dokumentarkiv och portfolior.</p>
      <p>All konvertering sker i din webbläsare, så dina bilder förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp bilder', description: 'Dra och släpp bilder i valfritt format som stöds, eller klicka för att välja filer.' },
      { step: 2, title: 'Ordna och anpassa', description: 'Ändra bildordning och välj sidstorlek samt orientering.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa din PDF och ladda ner resultatet.' },
    ],
    useCases: [
      { title: 'Fotosamlingar', description: 'Samla foton från olika källor i ett gemensamt fotoalbum i PDF-format.', icon: 'images' },
      { title: 'Dokument i blandade format', description: 'Konvertera bilder i olika filformat till ett enda enhetligt PDF-dokument.', icon: 'file-stack' },
      { title: 'Arkivering', description: 'Skapa PDF-arkiv från bildsamlingar för långsiktig lagring.', icon: 'archive' },
    ],
    faq: [
      { question: 'Vilka bildformat stöds?', answer: 'JPG, JPEG, PNG, WebP, BMP, TIFF, TIF, SVG, HEIC och HEIF stöds.' },
      { question: 'Kan jag blanda olika bildformat?', answer: 'Ja, du kan kombinera bilder i olika format i en och samma PDF.' },
      { question: 'Bevaras bildkvaliteten?', answer: 'Ja, bilderna bäddas in i originalkvalitet om du inte själv väljer att komprimera dem.' },
    ],
  },

  'png-to-pdf': {
    title: 'PNG till PDF',
    metaDescription: 'Konvertera PNG-bilder till PDF. Bevara transparens och kombinera flera PNG-filer.',
    keywords: ['png till pdf', 'konvertera png', 'png-konverterare', 'transparent bild till pdf'],
    description: `
      <p>PNG till PDF konverterar dina PNG-bilder till PDF-dokument med bibehållen transparens. Perfekt för grafik, logotyper, skärmdumpar och bilder med genomskinlig bakgrund.</p>
      <p>Kombinera flera PNG-filer i en enda PDF, välj egen ordning och anpassa sidinställningarna. Originalbildernas höga kvalitet bevaras genom hela konverteringen.</p>
      <p>All konvertering sker i din webbläsare, så dina bilder förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PNG-filer', description: 'Dra och släpp dina PNG-bilder eller klicka för att välja filer.' },
      { step: 2, title: 'Ordna och anpassa', description: 'Ändra ordning på bilderna och välj sidstorlek.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa din PDF och ladda ner den.' },
    ],
    useCases: [
      { title: 'Grafikportfolio', description: 'Samla PNG-grafik och designer i en proffsig PDF-portfolio.', icon: 'palette' },
      { title: 'Skärmdumpsdokumentation', description: 'Gör om skärmdumpar till överskådlig PDF-dokumentation.', icon: 'monitor' },
      { title: 'Logotypsamlingar', description: 'Skapa PDF-kataloger med logotyper och grafiskt material.', icon: 'award' },
    ],
    faq: [
      { question: 'Bevaras transparensen?', answer: 'Ja, genomskinliga partier i PNG-bilder bevaras i den färdiga PDF-filen.' },
      { question: 'Hur hanteras animerade PNG-filer?', answer: 'Animerade PNG-bilder konverteras som stillbilder utifrån den första bildrutan.' },
      { question: 'Kan jag ange en bakgrundsfärg?', answer: 'Ja, du kan välja en bakgrundsfärg för genomskinliga områden.' },
    ],
  },

  'webp-to-pdf': {
    title: 'WebP till PDF',
    metaDescription: 'Konvertera WebP-bilder till PDF. Smidig konvertering av moderna webbilder med bibehållen kvalitet.',
    keywords: ['webp till pdf', 'konvertera webp', 'webp-konverterare', 'webbild till pdf'],
    description: `
      <p>WebP till PDF konverterar moderna WebP-bilder till PDF-dokument. WebP är ett utbrett bildformat på webben, och med det här verktyget gör du enkelt om bilderna för utskrift eller arkivering.</p>
      <p>Slå ihop flera WebP-filer i en enda PDF med valfria sidinställningar. Bildkvaliteten bevaras samtidigt som PDF-filen hålls kompakt.</p>
      <p>All konvertering sker i din webbläsare, så dina bilder förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp WebP-filer', description: 'Dra och släpp dina WebP-bilder eller klicka för att välja filer.' },
      { step: 2, title: 'Anpassa inställningar', description: 'Ordna bilderna och välj sidstorlek och orientering.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa din PDF.' },
    ],
    useCases: [
      { title: 'Arkivera webbinnehåll', description: 'Konvertera webbilder till PDF för smidig offlinearkivering.', icon: 'globe' },
      { title: 'Utskriftsförberedelse', description: 'Gör om WebP-bilder till PDF så att de blir enkla att skriva ut.', icon: 'printer' },
      { title: 'Enhetligt format', description: 'Konvertera WebP till allmänt kompatibelt PDF-format.', icon: 'file-check' },
    ],
    faq: [
      { question: 'Vad är WebP-formatet?', answer: 'WebP är ett modernt bildformat utvecklat av Google som ger effektiv komprimering för bilder på webben.' },
      { question: 'Bevaras bildkvaliteten?', answer: 'Ja, konverteringen bevarar den ursprungliga bildkvaliteten.' },
      { question: 'Kan jag konvertera animerade WebP-filer?', answer: 'Animerade WebP-filer konverteras som statiska bilder.' },
    ],
  },

  'svg-to-pdf': {
    title: 'SVG till PDF',
    metaDescription: 'Konvertera SVG-vektorgrafik till PDF. Bevara skalbarhet och knivskarp kvalitet.',
    keywords: ['svg till pdf', 'konvertera svg', 'vektor till pdf', 'skalbar grafik till pdf'],
    description: `
      <p>SVG till PDF konverterar skalbar vektorgrafik till PDF-dokument med bibehållen vektorkvalitet. SVG-filer förblir knivskarpa i alla storlekar, och samma skärpa följer med in i PDF-filen.</p>
      <p>Perfekt för logotyper, ikoner, illustrationer och tekniska ritningar. Den färdiga PDF-filen behåller den ursprungliga vektorgrafikens fulla skalbarhet.</p>
      <p>All konvertering sker i din webbläsare, så dina filer förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp SVG-filer', description: 'Dra och släpp dina SVG-filer eller klicka för att välja.' },
      { step: 2, title: 'Anpassa inställningar', description: 'Välj sidstorlek och hur grafiken ska placeras.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa din vektorbaserade PDF.' },
    ],
    useCases: [
      { title: 'Konvertera logotyper', description: 'Gör om SVG-logotyper till PDF för trycksaker och presentationer.', icon: 'award' },
      { title: 'Tekniska ritningar', description: 'Konvertera CAD-exporter och tekniska illustrationer till PDF.', icon: 'ruler' },
      { title: 'Ikonsamlingar', description: 'Skapa PDF-översikter med ikoner och grafiska symboler.', icon: 'grid' },
    ],
    faq: [
      { question: 'Bevaras vektorkvaliteten?', answer: 'Ja, vektorkvaliteten från SVG-filen bevaras helt i PDF-dokumentet.' },
      { question: 'Fungerar det med avancerade SVG-filer?', answer: 'Ja, komplexa SVG-filer med toningar, filter och effekter stöds.' },
      { question: 'Vad händer med inbäddade teckensnitt?', answer: 'Inbäddade teckensnitt i SVG-filer bevaras i den konverterade PDF-filen.' },
    ],
  },

  'bmp-to-pdf': {
    title: 'BMP till PDF',
    metaDescription: 'Konvertera BMP-bitmappsbilder till PDF. Stöd för äldre bildformat med bibehållen kvalitet.',
    keywords: ['bmp till pdf', 'konvertera bmp', 'bitmapp till pdf', 'bmp-konverterare'],
    description: `
      <p>BMP till PDF konverterar bitmappsbilder till PDF-dokument. BMP är ett äldre bildformat som ofta förekommer i Windows-miljöer, och verktyget gör det enkelt att omvandla filerna till modernt PDF-format.</p>
      <p>Slå ihop flera BMP-filer till en enda PDF med valfria sidinställningar. De normalt stora BMP-filerna komprimeras effektivt samtidigt som bildkvaliteten bevaras.</p>
      <p>All konvertering sker i din webbläsare, så dina bilder förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp BMP-filer', description: 'Dra och släpp dina BMP-bilder eller klicka för att välja filer.' },
      { step: 2, title: 'Anpassa inställningar', description: 'Ordna bilderna och välj sidinställningar.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa din PDF.' },
    ],
    useCases: [
      { title: 'Konvertera äldre filer', description: 'Omvandla gamla BMP-bilder till modernt PDF-format.', icon: 'history' },
      { title: 'Skärmdumpar från Windows', description: 'Konvertera bitmappsskärmdumpar från Windows till PDF.', icon: 'monitor' },
      { title: 'Modernisera bildarkiv', description: 'Uppdatera äldre bildarkiv till smidiga PDF-dokument.', icon: 'archive' },
    ],
    faq: [
      { question: 'Minskar filstorleken?', answer: 'Ja, BMP-filer komprimeras vanligtvis kraftigt när de konverteras till PDF.' },
      { question: 'Bevaras bildkvaliteten?', answer: 'Ja, bildkvaliteten bibehålls under konverteringen.' },
      { question: 'Vilka färgdjup i BMP stöds?', answer: 'Alla vanliga BMP-färgdjup stöds, inklusive 24-bitars och 32-bitars.' },
    ],
  },

  'psd-to-pdf': {
    title: 'PSD till PDF',
    metaDescription: 'Konvertera filer från Adobe Photoshop (PSD) till PDF. Stöder flera filer samtidigt och bevarar bildkvaliteten.',
    keywords: ['psd till pdf', 'konvertera psd', 'photoshop till pdf', 'psd-konverterare', 'adobe psd till pdf'],
    description: `
      <p>PSD till PDF konverterar filer från Adobe Photoshop (PSD) till PDF-dokument. Med verktyget kan du granska och dela PSD-designer utan att behöva ha Adobe Photoshop installerat.</p>
      <p>Du kan konvertera flera PSD-filer åt gången och slå ihop dem till ett enda PDF-dokument. Verktyget återger de synliga lagren i varje PSD-fil som högupplösta PDF-sidor.</p>
      <p>All konvertering sker lokalt i din webbläsare, så dina designer förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PSD-filer', description: 'Dra och släpp dina PSD- eller PSB-filer, eller klicka för att välja dem från din enhet.' },
      { step: 2, title: 'Ordna filerna', description: 'Dra och släpp miniatyrbilderna för att lägga filerna i önskad ordning.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att rendera PSD-filerna och ladda ner ditt PDF-dokument.' },
    ],
    useCases: [
      { title: 'Dela designer', description: 'Dela designer från Adobe Photoshop med kunder och kollegor som inte har programmet.', icon: 'share-2' },
      { title: 'Portfoliobyggande', description: 'Samla dina designarbeten i en proffsig PDF-portfolio.', icon: 'layout' },
      { title: 'Tryckförberedelse', description: 'Konvertera designfiler till PDF inför utskrift eller granskning.', icon: 'printer' },
    ],
    faq: [
      { question: 'Behöver jag ha Adobe Photoshop installerat?', answer: 'Nej, verktyget fungerar helt i din webbläsare utan att Adobe Photoshop behövs.' },
      { question: 'Bevaras lagren i PDF-filen?', answer: 'Verktyget återger den synliga sammansatta bilden i PSD-filen. Enskilda lager slås samman i PDF-filen.' },
      { question: 'Vad är maximal filstorlek?', answer: 'Du kan ladda upp filer på upp till 100 MB styck. Stora PSD-filer kan ta en liten stund att bearbeta.' },
    ],
  },

  'heic-to-pdf': {
    title: 'HEIC till PDF',
    metaDescription: 'Konvertera HEIC-foton från iPhone till PDF. Enkel konvertering av bildformatet från Apple.',
    keywords: ['heic till pdf', 'konvertera heic', 'iphone-foto till pdf', 'apple-bild till pdf'],
    description: `
      <p>HEIC till PDF konverterar foton i bildformatet High Efficiency Image Format från Apple till PDF-dokument. HEIC är standardformatet för foton på iPhone och iPad, och verktyget gör bilderna lätta att dela överallt.</p>
      <p>Kombinera flera HEIC-foton till en enda PDF — perfekt för fotoalbum eller dokumentarkiv direkt från mobilbilder.</p>
      <p>All konvertering sker i din webbläsare, så dina foton förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp HEIC-filer', description: 'Dra och släpp dina HEIC-foton eller klicka för att välja filer.' },
      { step: 2, title: 'Ordna fotona', description: 'Ändra ordning på fotona och välj sidinställningar.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa din PDF.' },
    ],
    useCases: [
      { title: 'Fotoalbum från iPhone', description: 'Skapa lättdelade PDF-album av foton tagna med iPhone.', icon: 'smartphone' },
      { title: 'Dokumentskanning', description: 'Konvertera avfotograferade dokument från mobilen till PDF.', icon: 'scan' },
      { title: 'Delning mellan plattformar', description: 'Gör om HEIC till PDF för problemfri visning på alla enheter.', icon: 'share-2' },
    ],
    faq: [
      { question: 'Vad är HEIC-formatet?', answer: 'HEIC (High Efficiency Image Container) är ett bildformat från Apple som ger effektivare komprimering än JPEG.' },
      { question: 'Stöds Live Photos?', answer: 'Live Photos konverteras som stillbilder utifrån huvudbildrutan.' },
      { question: 'Bevaras EXIF-data?', answer: 'Du kan själv välja om bildernas metadata ska behållas eller tas bort vid konverteringen.' },
    ],
  },

  'tiff-to-pdf': {
    title: 'TIFF till PDF',
    metaDescription: 'Konvertera TIFF-bilder till PDF. Stöd för flersidiga TIFF-filer och högkvalitativ konvertering.',
    keywords: ['tiff till pdf', 'konvertera tiff', 'tif till pdf', 'flersidig tiff'],
    description: `
      <p>TIFF till PDF konverterar TIFF-bilder, inklusive flersidiga TIFF-filer, till PDF-dokument. TIFF används ofta för högupplösta skanningar och professionell grafik.</p>
      <p>Flersidiga TIFF-filer konverteras automatiskt till flersidiga PDF-dokument, och kvaliteten i dina originalbilder bevaras.</p>
      <p>All konvertering sker i din webbläsare, så dina filer förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp TIFF-filer', description: 'Dra och släpp dina TIFF-filer eller klicka för att välja.' },
      { step: 2, title: 'Anpassa inställningar', description: 'Välj sidinställningar och komprimeringsalternativ.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa din PDF.' },
    ],
    useCases: [
      { title: 'Skannade dokument', description: 'Konvertera högupplösta skanningar från TIFF till PDF.', icon: 'scan' },
      { title: 'Professionell grafik', description: 'Gör om högupplösta TIFF-bilder till PDF för smidig delning.', icon: 'image' },
      { title: 'Arkivkonvertering', description: 'Omvandla TIFF-arkiv till mer lättillgängligt PDF-format.', icon: 'archive' },
    ],
    faq: [
      { question: 'Stöds flersidiga TIFF-filer?', answer: 'Ja, flersidiga TIFF-filer konverteras automatiskt till flersidiga PDF-dokument.' },
      { question: 'Bevaras kvaliteten?', answer: 'Ja, kvaliteten från TIFF-filen bevaras fullt ut i PDF-resultatet.' },
      { question: 'Vilken komprimering används?', answer: 'Du kan välja mellan förlustfri och förstörande komprimering.' },
    ],
  },

  'txt-to-pdf': {
    title: 'Text till PDF',
    metaDescription: 'Konvertera rena textfiler till PDF. Anpassa teckensnitt, marginaler och sidlayout.',
    keywords: ['txt till pdf', 'text till pdf', 'konvertera textfil', 'ren text till pdf'],
    description: `
      <p>Text till PDF konverterar rena textfiler till snyggt formaterade PDF-dokument. Anpassa teckensnitt, textstorlek, marginaler och sidlayout för att skapa lättlästa dokument från enkel text.</p>
      <p>Perfekt för att konvertera källkodsfiler, loggar, anteckningar och annat rent textinnehåll till delbart PDF-format.</p>
      <p>All konvertering sker i din webbläsare, så dina filer förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp textfil', description: 'Dra och släpp din .txt-fil eller klicka för att välja.' },
      { step: 2, title: 'Anpassa formatering', description: 'Välj teckensnitt, textstorlek, marginaler och sidinställningar.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa din formaterade PDF.' },
    ],
    useCases: [
      { title: 'Koddokumentation', description: 'Konvertera källkodsfiler till PDF för dokumentation och granskning.', icon: 'code' },
      { title: 'Arkivera loggfiler', description: 'Konvertera loggfiler till PDF för smidig arkivering.', icon: 'file-text' },
      { title: 'Formatera anteckningar', description: 'Gör om enkla textanteckningar till snygga PDF-dokument.', icon: 'sticky-note' },
    ],
    faq: [
      { question: 'Vilka teckensnitt finns att välja på?', answer: 'Det finns flera teckensnitt, inklusive teckensnitt med fast breddsteg för kod.' },
      { question: 'Bryts långa rader automatiskt?', answer: 'Ja, långa rader radbryts automatiskt så att de ryms på sidan.' },
      { question: 'Bevaras indrag och mellanrum?', answer: 'Ja, blanksteg och indrag från originaltexten bevaras.' },
    ],
  },

  'json-to-pdf': {
    title: 'JSON till PDF',
    metaDescription: 'Konvertera JSON-filer till formaterad PDF. Syntaxmarkering och strukturerad visning.',
    keywords: ['json till pdf', 'konvertera json', 'json-visare', 'formatera json'],
    description: `
      <p>JSON till PDF konverterar JSON-datafiler till snyggt formaterade och lättlästa PDF-dokument. Resultatet får tydlig syntaxmarkering och prydliga indrag för enkel läsning.</p>
      <p>Perfekt för att dokumentera API-svar, konfigurationsfiler eller annan JSON-data som ska delas eller arkiveras i ett läsbart format.</p>
      <p>All konvertering sker i din webbläsare, så din data förblir privat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp JSON-fil', description: 'Dra och släpp din .json-fil eller klicka för att välja.' },
      { step: 2, title: 'Anpassa visning', description: 'Välj formateringsinställningar och syntaxmarkering.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa din formaterade PDF.' },
    ],
    useCases: [
      { title: 'API-dokumentation', description: 'Konvertera API-svar till PDF för dokumentation och rapportering.', icon: 'code' },
      { title: 'Konfigurationsarkiv', description: 'Arkivera konfigurationsfiler i ett läsbart PDF-format.', icon: 'settings' },
      { title: 'Datarapporter', description: 'Skapa PDF-rapporter utifrån exporterad JSON-data.', icon: 'bar-chart' },
    ],
    faq: [
      { question: 'Ingår syntaxmarkering?', answer: 'Ja, JSON-syntaxen färgkodas för nycklar, värden och datatyper.' },
      { question: 'Hur hanteras nästlad data?', answer: 'Nästlade objekt och listor får tydliga indrag för god läsbarhet.' },
      { question: 'Hur hanteras stora JSON-filer?', answer: 'Stora filer delas automatiskt upp över flera sidor.' },
    ],
  },

  'word-to-pdf': {
    title: 'Word till PDF',
    metaDescription: 'Konvertera Word-dokument (DOCX) till PDF. Bevara formatering och layout i dina konverterade dokument.',
    keywords: ['word till pdf', 'docx till pdf', 'konvertera word', 'word-konverterare', 'microsoft word till pdf'],
    description: `
      <p>Word till PDF konverterar dokument från Microsoft Word till PDF-format med bibehållen formatering, layout och innehållsstruktur.</p>
      <p>Ladda upp dina DOCX-filer och få färdiga PDF-dokument av hög kvalitet för delning, utskrift eller arkivering. Konverteringen bevarar textformatering, styckesformat och grundläggande dokumentstruktur.</p>
      <p>All konvertering sker lokalt i din webbläsare, så dina dokument förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp Word-dokument', description: 'Dra och släpp din .docx-fil eller klicka för att välja den från din enhet.' },
      { step: 2, title: 'Invänta bearbetning', description: 'Verktyget läser in dokumentet och förbereder konverteringen.' },
      { step: 3, title: 'Ladda ner PDF', description: 'Klicka på Ladda ner för att spara ditt konverterade PDF-dokument.' },
    ],
    useCases: [
      { title: 'Dela dokument', description: 'Konvertera Word-dokument till PDF så att alla kan öppna och läsa dem likadant.', icon: 'share-2' },
      { title: 'Utskriftsförberedelse', description: 'Skapa utskriftsklara PDF-filer från Word-dokument.', icon: 'printer' },
      { title: 'Dokumentarkivering', description: 'Arkivera Word-dokument i ett stabilt PDF-format för långsiktig lagring.', icon: 'archive' },
    ],
    faq: [
      { question: 'Stöds .doc-formatet?', answer: 'Just nu stöds enbart .docx-formatet. Konvertera gärna .doc-filer till .docx först i Microsoft Word eller LibreOffice.' },
      { question: 'Bevaras bilder?', answer: 'Textinnehåll och grundläggande formatering bevaras. Mer avancerade layouter med många bilder kan få en något förenklad återgivning.' },
      { question: 'Är konverteringen säker?', answer: 'Ja, all bearbetning sker i din webbläsare. Dina dokument lämnar aldrig din enhet.' },
    ],
  },

  'excel-to-pdf': {
    title: 'Excel till PDF',
    metaDescription: 'Konvertera Excel-kalkylblad (XLSX) till PDF. Bevara tabeller och data i dina konverterade dokument.',
    keywords: ['excel till pdf', 'xlsx till pdf', 'konvertera excel', 'kalkylblad till pdf', 'microsoft excel till pdf'],
    description: `
      <p>Excel till PDF konverterar kalkylblad från Microsoft Excel till PDF-format med bibehållen tabellstruktur och tydlig datauppställning.</p>
      <p>Ladda upp dina XLSX-filer och få rena PDF-dokument med prydligt formaterade tabeller. Varje blad i arbetsboken blir ett eget avsnitt i PDF-filen.</p>
      <p>All konvertering sker lokalt i din webbläsare, så din data förblir privat och säker.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp Excel-fil', description: 'Dra och släpp din .xlsx-fil eller klicka för att välja den från din enhet.' },
      { step: 2, title: 'Invänta bearbetning', description: 'Verktyget läser in kalkylbladet och konverterar alla blad.' },
      { step: 3, title: 'Ladda ner PDF', description: 'Klicka på Ladda ner för att spara ditt konverterade PDF-dokument.' },
    ],
    useCases: [
      { title: 'Dela rapporter', description: 'Konvertera rapporter från Excel till PDF för smidig delning med mottagare.', icon: 'file-text' },
      { title: 'Arkivera data', description: 'Arkivera kalkylbladsdata i ett stabilt och lättläst PDF-format.', icon: 'archive' },
      { title: 'Utskriftsförberedelse', description: 'Skapa utskriftsklara PDF-filer från arbetsblad i Excel.', icon: 'printer' },
    ],
    faq: [
      { question: 'Stöds flera blad i samma arbetsbok?', answer: 'Ja, alla blad i arbetsboken konverteras och tas med i PDF-filen.' },
      { question: 'Stöds .xls-formatet?', answer: 'Just nu stöds enbart .xlsx-formatet. Spara .xls-filer som .xlsx innan du konverterar.' },
      { question: 'Bevaras formler?', answer: 'PDF-filen visar de beräknade värdena, eftersom formler inte är körbara i PDF-format.' },
    ],
  },

  'pptx-to-pdf': {
    title: 'PowerPoint till PDF',
    metaDescription: 'Konvertera PowerPoint-presentationer (PPTX) till PDF. Bevara bilder och innehåll för enkel delning.',
    keywords: ['powerpoint till pdf', 'pptx till pdf', 'konvertera pptx', 'presentation till pdf', 'bildspel till pdf'],
    description: `
      <p>PowerPoint till PDF konverterar presentationer från Microsoft PowerPoint till PDF-format och bevarar innehåll och text för enkel delning och visning.</p>
      <p>Varje presentationsbild blir en egen sida i PDF-filen i rätt ordningsföljd. Perfekt när du vill dela presentationer med personer som inte har PowerPoint installerat.</p>
      <p>All konvertering sker lokalt i din webbläsare, så dina presentationer förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PowerPoint-fil', description: 'Dra och släpp din .pptx-fil eller klicka för att välja den från din enhet.' },
      { step: 2, title: 'Invänta bearbetning', description: 'Verktyget läser in presentationsbilderna och skapar PDF-filen.' },
      { step: 3, title: 'Ladda ner PDF', description: 'Klicka på Ladda ner för att spara ditt konverterade PDF-dokument.' },
    ],
    useCases: [
      { title: 'Dela presentationer', description: 'Dela presentationer med vem som helst utan att mottagaren behöver PowerPoint.', icon: 'share-2' },
      { title: 'Skapa åhörarkopior', description: 'Ta fram utdelningsmaterial i PDF-format från dina presentationsbilder.', icon: 'file-text' },
      { title: 'Arkivera presentationer', description: 'Arkivera presentationer i ett stabilt PDF-format.', icon: 'archive' },
    ],
    faq: [
      { question: 'Bevaras animeringar?', answer: 'PDF är ett statiskt format, så animeringar och bildövergångar följer inte med. Varje bild blir en statisk sida.' },
      { question: 'Stöds .ppt-formatet?', answer: 'Just nu stöds enbart .pptx-formatet. Konvertera .ppt-filer till .pptx först.' },
      { question: 'Följer stödanteckningar med?', answer: 'Just nu inkluderas inte stödanteckningar i den konverterade PDF-filen.' },
    ],
  },

  'xps-to-pdf': {
    title: 'XPS till PDF',
    metaDescription: 'Konvertera XPS-dokument till PDF-format. Noggrann konvertering som bevarar layout och grafik.',
    keywords: ['xps till pdf', 'konvertera xps', 'xps-konverterare', 'microsoft xps till pdf', 'oxps till pdf'],
    description: `
      <p>XPS till PDF konverterar dokument i Microsoft XPS (XML Paper Specification) till PDF-format med bibehållen layout, text och vektorgrafik.</p>
      <p>XPS är ett fast dokumentformat som påminner om PDF. Verktyget använder inbyggd XPS-tolkning för noggrann konvertering som återger dina dokument troget.</p>
      <p>All konvertering sker lokalt i din webbläsare, så dina dokument förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp XPS-fil', description: 'Dra och släpp din .xps-fil eller klicka för att välja den från din enhet.' },
      { step: 2, title: 'Invänta bearbetning', description: 'Verktyget tolkar och konverterar XPS-dokumentet.' },
      { step: 3, title: 'Ladda ner PDF', description: 'Klicka på Ladda ner för att spara ditt konverterade PDF-dokument.' },
    ],
    useCases: [
      { title: 'Formatkonvertering', description: 'Konvertera XPS-dokument till det betydligt mer spridda PDF-formatet.', icon: 'file' },
      { title: 'Dela dokument', description: 'Dela XPS-dokument med mottagare som saknar XPS-visare.', icon: 'share-2' },
      { title: 'Arkivmigrering', description: 'Flytta gamla XPS-arkiv till PDF för bättre framtidssäkerhet och kompatibilitet.', icon: 'archive' },
    ],
    faq: [
      { question: 'Vad är XPS-formatet?', answer: 'XPS (XML Paper Specification) är det fasta dokumentformatet från Microsoft, liknande PDF, och används ofta vid utskrifter i Windows.' },
      { question: 'Är konverteringen förlustfri?', answer: 'Ja, konverteringen bevarar text, grafik och layout med hög noggrannhet.' },
      { question: 'Stöds flersidiga XPS-filer?', answer: 'Ja, alla sidor i XPS-dokumentet konverteras till PDF.' },
    ],
  },

  'rtf-to-pdf': {
    title: 'RTF till PDF',
    metaDescription: 'Konvertera RTF-filer (Rich Text Format) till PDF. Bevara textformateringen i dina dokument.',
    keywords: ['rtf till pdf', 'konvertera rtf', 'rich text till pdf', 'rtf-konverterare'],
    description: `
      <p>RTF till PDF konverterar filer i Rich Text Format till PDF-dokument. RTF är ett brett stött textformat som innehåller grundläggande formatering såsom teckensnitt, färger och stilar.</p>
      <p>Ladda upp dina RTF-filer och få rena PDF-dokument där textinnehåll och grundformatering bevaras. Perfekt för att omvandla äldre dokument till modernt PDF-format.</p>
      <p>All konvertering sker lokalt i din webbläsare, så dina dokument förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp RTF-fil', description: 'Dra och släpp din .rtf-fil eller klicka för att välja den från din enhet.' },
      { step: 2, title: 'Invänta bearbetning', description: 'Verktyget tolkar och konverterar RTF-innehållet.' },
      { step: 3, title: 'Ladda ner PDF', description: 'Klicka på Ladda ner för att spara ditt konverterade PDF-dokument.' },
    ],
    useCases: [
      { title: 'Konvertera äldre dokument', description: 'Gör om gamla RTF-filer till modernt PDF-format.', icon: 'history' },
      { title: 'Dela dokument', description: 'Dela RTF-dokument i ett PDF-format som går att öppna överallt.', icon: 'share-2' },
      { title: 'Arkivera dokument', description: 'Arkivera RTF-filer i ett stabilt PDF-format för långtidslagring.', icon: 'archive' },
    ],
    faq: [
      { question: 'Vilken formatering bevaras?', answer: 'Grundläggande textformatering som teckensnitt, stycken och stilar konverteras. Mer avancerade RTF-funktioner kan förenklas.' },
      { question: 'Kan jag konvertera flera RTF-filer samtidigt?', answer: 'Just nu konverteras en fil i taget. Använd Slå ihop PDF om du vill sammanfoga flera konverterade filer.' },
      { question: 'Stöds inbäddade bilder?', answer: 'Fokus ligger på textinnehållet, och inbäddade objekt kanske inte alltid återges.' },
    ],
  },

  'epub-to-pdf': {
    title: 'EPUB till PDF',
    metaDescription: 'Konvertera EPUB-e-böcker till PDF. Bevara formatering, bilder och kapitelstruktur.',
    keywords: ['epub till pdf', 'konvertera epub', 'e-bok till pdf', 'epub-konverterare'],
    description: `
      <p>EPUB till PDF konverterar elektroniska böcker till PDF-dokument av hög kvalitet. EPUB är det vanligaste e-boksformatet och används av de flesta läsplattor och digitala bibliotek.</p>
      <p>Verktyget bevarar textformatering, bilder och kapitelstruktur från dina e-böcker. Perfekt när du vill skriva ut, arkivera eller dela en e-bok i ett format som fungerar på alla enheter.</p>
      <p>All konvertering sker lokalt i din webbläsare med modern renderingsteknik, vilket gör konverteringen snabb och håller dina böcker privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp EPUB-fil', description: 'Dra och släpp din .epub-fil eller klicka för att välja den från din enhet.' },
      { step: 2, title: 'Invänta konvertering', description: 'Verktyget renderar och konverterar alla sidor i din e-bok.' },
      { step: 3, title: 'Ladda ner PDF', description: 'Klicka på Ladda ner för att spara ditt konverterade PDF-dokument.' },
    ],
    useCases: [
      { title: 'Skriv ut e-böcker', description: 'Konvertera e-böcker till PDF för fysisk utskrift.', icon: 'printer' },
      { title: 'Arkivera böcker', description: 'Lagra e-böcker i ett stabilt och långsiktigt PDF-format.', icon: 'archive' },
      { title: 'Dela dokument', description: 'Dela e-böcker med vem som helst, även utan läsplatta.', icon: 'share-2' },
    ],
    faq: [
      { question: 'Bevaras formateringen?', answer: 'Ja! Verktyget använder inbyggd EPUB-rendering som bevarar textformatering, bilder och layout med hög noggrannhet.' },
      { question: 'Stöds DRM-skyddade EPUB-filer?', answer: 'Nej, DRM-skyddade e-böcker kan inte konverteras. Endast DRM-fria EPUB-filer stöds.' },
      { question: 'Hur bestäms sidstorleken?', answer: 'EPUB-innehållet renderas till standardstorleken A4 för bästa läsbarhet.' },
    ],
  },

  'mobi-to-pdf': {
    title: 'MOBI till PDF',
    metaDescription: 'Konvertera MOBI-e-böcker till PDF. Stöd för Kindle-formatet med högkvalitativ återgivning.',
    keywords: ['mobi till pdf', 'konvertera mobi', 'kindle till pdf', 'azw till pdf', 'mobi-konverterare'],
    description: `
      <p>MOBI till PDF konverterar e-boksfiler för Amazon Kindle till PDF-dokument av hög kvalitet. MOBI-formatet (inklusive AZW och AZW3) är det egenutvecklade e-boksformatet från Amazon för Kindle-enheter.</p>
      <p>Verktyget bevarar textformatering, bilder och struktur från dina Kindle-böcker. Perfekt för utskrift, arkivering eller läsning på enheter som saknar stöd för MOBI.</p>
      <p>All konvertering sker lokalt i din webbläsare med modern renderingsteknik, så dina böcker förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp MOBI-fil', description: 'Dra och släpp din .mobi-, .azw- eller .azw3-fil, eller klicka för att välja den från din enhet.' },
      { step: 2, title: 'Invänta konvertering', description: 'Verktyget renderar och konverterar alla sidor i din e-bok.' },
      { step: 3, title: 'Ladda ner PDF', description: 'Klicka på Ladda ner för att spara ditt konverterade PDF-dokument.' },
    ],
    useCases: [
      { title: 'Skriv ut Kindle-böcker', description: 'Konvertera e-böcker från Kindle till PDF för fysisk utskrift.', icon: 'printer' },
      { title: 'Arkivera böcker', description: 'Lagra Kindle-böcker i ett universellt PDF-format.', icon: 'archive' },
      { title: 'Läs på fler enheter', description: 'Läs Kindle-böcker på enheter som enbart stöder PDF.', icon: 'tablet-smartphone' },
    ],
    faq: [
      { question: 'Vilka MOBI-format stöds?', answer: 'Verktyget stöder .mobi-, .azw- och .azw3-filer (utan DRM-skydd).' },
      { question: 'Stöds DRM-skyddade Kindle-böcker?', answer: 'Nej, DRM-skyddade e-böcker kan inte konverteras. Endast DRM-fria filer stöds.' },
      { question: 'Bevaras min formatering?', answer: 'Ja! Verktyget använder inbyggd MOBI-rendering för att bevara text, bilder och layout.' },
    ],
  },

  'djvu-to-pdf': {
    title: 'DJVU till PDF',
    metaDescription: 'Konvertera DJVU-dokument till PDF. Högkvalitativ rendering för skannade dokument och böcker.',
    keywords: ['djvu till pdf', 'konvertera djvu', 'djvu-konverterare', 'djvu pdf', 'djv till pdf'],
    description: `
      <p>DJVU till PDF konverterar DjVu-dokument till PDF-filer av hög kvalitet. DjVu är ett filformat som utvecklats särskilt för lagring av skannade dokument, framför allt sådana som blandar text, linjeteckningar och fotografier.</p>
      <p>Verktyget renderar varje sida i din DJVU-fil med vald upplösning i DPI och samlar dem i ett komplett PDF-dokument. Perfekt för skannade böcker, tekniska handböcker och arkivhandlingar.</p>
      <p>All konvertering sker lokalt i din webbläsare, så dina dokument förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp DJVU-fil', description: 'Dra och släpp din .djvu- eller .djv-fil, eller klicka för att välja den från din enhet.' },
      { step: 2, title: 'Anpassa inställningar', description: 'Välj utdataupplösning (72, 150 eller 300 DPI) och bildkvalitet för PDF-filen.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera till PDF och ladda ner ditt färdiga dokument.' },
    ],
    useCases: [
      { title: 'Arkivera dokument', description: 'Konvertera DJVU-arkiv till det universella PDF-formatet.', icon: 'archive' },
      { title: 'Dela skannade böcker', description: 'Dela skannade böcker i PDF-format för bredare kompatibilitet.', icon: 'share-2' },
      { title: 'Skriv ut dokument', description: 'Konvertera DJVU till högupplöst PDF inför utskrift.', icon: 'printer' },
    ],
    faq: [
      { question: 'Vad är DJVU-formatet?', answer: 'DjVu är ett filformat avsett för skannade dokument med text, teckningar och bilder, med hög komprimering för skannat material.' },
      { question: 'Vilken DPI bör jag välja?', answer: '72 DPI räcker för skärmläsning, 150 DPI passar för vanliga dokument och 300 DPI ger hög kvalitet för utskrift.' },
      { question: 'Blir texten sökbar?', answer: 'Sidorna renderas som bilder. Om du behöver sökbar text kan du köra vårt verktyg OCR-skanna PDF efter konverteringen.' },
    ],
  },

  'fb2-to-pdf': {
    title: 'FB2 till PDF',
    metaDescription: 'Konvertera FictionBook-e-böcker (FB2) till PDF. Stöder flera filer samtidigt med högkvalitativ återgivning.',
    keywords: ['fb2 till pdf', 'konvertera fb2', 'fictionbook till pdf', 'fb2-konverterare', 'fb2.zip till pdf'],
    description: `
      <p>FB2 till PDF konverterar e-böcker i FictionBook-format (FB2) till PDF-dokument av hög kvalitet. FB2 är ett välkänt XML-baserat e-boksformat som används flitigt i bland annat Östeuropa.</p>
      <p>Verktyget stöder både .fb2- och .fb2.zip-filer och kan hantera flera filer åt gången. Textformatering, bilder och kapitelstruktur bevaras i den färdiga PDF-filen.</p>
      <p>All konvertering sker lokalt i din webbläsare med modern renderingsteknik, vilket gör processen snabb och håller dina böcker privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp FB2-filer', description: 'Dra och släpp en eller flera .fb2- eller .fb2.zip-filer, eller klicka för att välja från din enhet.' },
      { step: 2, title: 'Välj kvalitet', description: 'Välj utdatakvalitet: Låg (72 DPI), Medel (150 DPI) eller Hög (300 DPI).' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera till PDF och ladda ner dina konverterade dokument.' },
    ],
    useCases: [
      { title: 'Skriv ut e-böcker', description: 'Konvertera FB2-e-böcker till PDF för fysisk utskrift.', icon: 'printer' },
      { title: 'Gruppkonvertering', description: 'Konvertera flera FB2-filer till PDF på en och samma gång.', icon: 'layers' },
      { title: 'Universellt format', description: 'Dela e-böcker i PDF-format som fungerar på alla enheter.', icon: 'share-2' },
    ],
    faq: [
      { question: 'Kan jag konvertera flera FB2-filer samtidigt?', answer: 'Ja! Verktyget stöder gruppkonvertering av upp till 20 FB2-filer åt gången.' },
      { question: 'Stöds .fb2.zip-filer?', answer: 'Ja, verktyget packar automatiskt upp och konverterar FB2-filer från .fb2.zip-arkiv.' },
      { question: 'Bevaras formateringen?', answer: 'Ja! Verktyget använder inbyggd FB2-rendering som bevarar textformatering, bilder och kapitelstruktur med hög precision.' },
    ],
  },

  // ==================== KONVERTERA FRÅN PDF ====================

  'pdf-to-jpg': {
    title: 'PDF till JPG',
    metaDescription: 'Konvertera PDF-sidor till JPG-bilder. Högkvalitativ bildexport med valfri upplösning.',
    keywords: ['pdf till jpg', 'pdf till jpeg', 'konvertera pdf till bild', 'spara pdf som bild'],
    description: `
      <p>PDF till JPG omvandlar sidor i ett PDF-dokument till högupplösta JPG-bilder. Konvertera hela dokumentet eller välj ut specifika sidor med full kontroll över upplösning och komprimeringskvalitet.</p>
      <p>Perfekt när du vill plocka ut bilder ur PDF-filer, skapa miniatyrbilder eller använda dokumentsidor på webben.</p>
      <p>All konvertering sker i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Välj sidor och kvalitet', description: 'Välj vilka sidor som ska konverteras och ställ in kvalitet och DPI.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa bilderna och ladda ner dem som ett ZIP-arkiv.' },
    ],
    useCases: [
      { title: 'Webbpublicering', description: 'Konvertera PDF-sidor till bilder för användning på webbplatser.', icon: 'globe' },
      { title: 'Sociala medier', description: 'Exportera sidor som bilder för delning i sociala kanaler.', icon: 'share-2' },
      { title: 'Presentationer', description: 'Omvandla PDF-sidor till bilder att infoga i presentationer.', icon: 'presentation' },
    ],
    faq: [
      { question: 'Vilka kvalitetsinställningar finns?', answer: 'Du kan välja DPI mellan 72 och 300 samt JPEG-kvalitet från 1 till 100.' },
      { question: 'Kan jag konvertera bara vissa sidor?', answer: 'Ja, du kan välja enstaka sidor eller sidintervall att konvertera.' },
      { question: 'Hur hanteras flera sidor?', answer: 'Varje sida blir en egen JPG-fil som packas i ett nedladdningsbart ZIP-arkiv.' },
    ],
  },

  'pdf-to-png': {
    title: 'PDF till PNG',
    metaDescription: 'Konvertera PDF-sidor till PNG-bilder. Förlustfri kvalitet med stöd för transparens.',
    keywords: ['pdf till png', 'konvertera pdf till png', 'pdf bildexport', 'förlustfri pdf-konvertering'],
    description: `
      <p>PDF till PNG omvandlar sidor i PDF-dokument till skarpa PNG-bilder med förlustfri komprimering. PNG bevarar bildkvaliteten helt utan kvalitetsförlust och har dessutom stöd för transparens.</p>
      <p>Idealiskt när du vill exportera grafik, diagram eller texttunga sidor där hög skärpa är avgörande.</p>
      <p>All konvertering sker i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Anpassa inställningar', description: 'Välj sidor och ställ in önskad upplösning (DPI).' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att exportera PNG-bilderna.' },
    ],
    useCases: [
      { title: 'Grafikexport', description: 'Exportera diagram och grafik med bibehållen skärpa.', icon: 'image' },
      { title: 'Designmaterial', description: 'Konvertera PDF-layouter till PNG för vidare bearbetning i bildprogram.', icon: 'palette' },
      { title: 'Dokumentation', description: 'Skapa skarpa illustrationer för teknisk dokumentation.', icon: 'file-text' },
    ],
    faq: [
      { question: 'Varför välja PNG i stället för JPG?', answer: 'PNG erbjuder förlustfri komprimering och stöd för transparens, vilket gör formatet bäst för grafik och skarp text.' },
      { question: 'Stöds genomskinliga bakgrunder?', answer: 'Ja, PDF-sidor med transparens bevaras i PNG-bilderna.' },
      { question: 'Vilken DPI bör jag välja?', answer: 'Använd 150 DPI för skärmvisning och 300 DPI för utskrift.' },
    ],
  },

  'pdf-to-webp': {
    title: 'PDF till WebP',
    metaDescription: 'Konvertera PDF-sidor till WebP-bilder. Modernt bildformat med hög komprimering.',
    keywords: ['pdf till webp', 'konvertera pdf till webp', 'modernt bildformat', 'webboptimerade bilder'],
    description: `
      <p>PDF till WebP omvandlar PDF-sidor till WebP-bilder — det moderna bildformatet från Google som förenar mycket god komprimering med hög bildkvalitet.</p>
      <p>WebP-bilder blir mindre än JPG och PNG vid motsvarande kvalitet, vilket gör dem idealiska för webben.</p>
      <p>All konvertering sker i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Välj kvalitetsinställningar', description: 'Välj vilka sidor som ska konverteras och ange kvalitet och komprimering.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa WebP-bilderna.' },
    ],
    useCases: [
      { title: 'Webboptimering', description: 'Skapa webboptimerade bilder direkt från PDF-innehåll.', icon: 'globe' },
      { title: 'Spara bandbredd', description: 'Minska bildernas filstorlek för snabbare laddningstider.', icon: 'zap' },
      { title: 'Moderna webbplatser', description: 'Använd effektiva bildformat i moderna webbprojekt.', icon: 'layout' },
    ],
    faq: [
      { question: 'Vad är WebP-formatet?', answer: 'WebP är ett modernt bildformat från Google som ger mycket bra komprimering.' },
      { question: 'Har WebP brett stöd?', answer: 'Ja, alla moderna webbläsare stöder WebP.' },
      { question: 'Hur mycket mindre blir WebP-filer?', answer: 'WebP-filer är vanligtvis 25–35 % mindre än motsvarande JPG-filer.' },
    ],
  },

  'pdf-to-bmp': {
    title: 'PDF till BMP',
    metaDescription: 'Konvertera PDF-sidor till BMP-bitmappsbilder. Okomprimerat format för maximal kompatibilitet.',
    keywords: ['pdf till bmp', 'konvertera pdf till bitmapp', 'okomprimerade bilder', 'äldre bildformat'],
    description: `
      <p>PDF till BMP konverterar sidor i PDF-dokument till BMP-bitmappsbilder. BMP är ett okomprimerat format som ger maximal kompatibilitet med äldre system och program.</p>
      <p>Även om BMP-filer är större än komprimerade bildformat ger de fullständig bildkvalitet och brett stöd i äldre miljöer.</p>
      <p>All konvertering sker i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Välj sidor', description: 'Välj vilka sidor som ska konverteras och ställ in DPI.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa BMP-bilderna.' },
    ],
    useCases: [
      { title: 'Äldre system', description: 'Skapa bilder som fungerar i äldre programvara och system.', icon: 'history' },
      { title: 'Windows-program', description: 'Generera BMP-filer för applikationer som kräver bitmappsformatet.', icon: 'monitor' },
      { title: 'Okomprimerade arkiv', description: 'Skapa okomprimerade bildarkiv direkt från PDF-dokument.', icon: 'archive' },
    ],
    faq: [
      { question: 'Varför använda BMP-formatet?', answer: 'BMP ger okomprimerad kvalitet och högsta möjliga kompatibilitet med äldre system.' },
      { question: 'Blir BMP-filer större?', answer: 'Ja, BMP-filer är okomprimerade och blir betydligt större än JPG och PNG.' },
      { question: 'Vilka färgdjup stöds?', answer: '24-bitars och 32-bitars färgdjup stöds.' },
    ],
  },

  'pdf-to-tiff': {
    title: 'PDF till TIFF',
    metaDescription: 'Konvertera PDF till TIFF-bilder. Professionell kvalitet med stöd för flersidiga TIFF-filer.',
    keywords: ['pdf till tiff', 'konvertera pdf till tiff', 'professionella bilder', 'flersidig tiff'],
    description: `
      <p>PDF till TIFF konverterar PDF-dokument till högkvalitativa TIFF-bilder. TIFF är standardformatet för professionellt tryck och arkivering tack vare sin förlustfria komprimering.</p>
      <p>Skapa enskilda TIFF-filer per sida eller slå ihop alla sidor i en enda flersidig TIFF-fil. Perfekt för tryckproduktion och långsiktig arkivering.</p>
      <p>All konvertering sker i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Anpassa utdata', description: 'Välj ensidig eller flersidig TIFF samt önskad upplösning (DPI).' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa TIFF-bilderna.' },
    ],
    useCases: [
      { title: 'Professionellt tryck', description: 'Ta fram tryckklara TIFF-filer direkt från PDF-dokument.', icon: 'printer' },
      { title: 'Dokumentarkivering', description: 'Arkivera handlingar i högupplöst TIFF-format.', icon: 'archive' },
      { title: 'Publicering', description: 'Konvertera PDF-filer till TIFF för redaktionella flöden och förlag.', icon: 'book' },
    ],
    faq: [
      { question: 'Kan jag skapa flersidiga TIFF-filer?', answer: 'Ja, du kan samla alla PDF-sidor i en enda flersidig TIFF-fil.' },
      { question: 'Vilka komprimeringsalternativ finns?', answer: 'LZW, ZIP och ingen komprimering finns tillgängliga.' },
      { question: 'Vilken DPI bör jag välja för tryck?', answer: 'Använd 300 DPI eller högre för professionellt tryck.' },
    ],
  },

  'pdf-to-cbz': {
    title: 'PDF till CBZ',
    metaDescription: 'Konvertera PDF-dokument till högupplösta serietidningsarkiv (.cbz). Med inbyggd metadata för Calibre OPF, ComicInfo XML och ZIP-kommentarer för smidig katalogisering.',
    keywords: ['pdf till cbz', 'pdf till serietidning', 'cbz-paketering', 'calibre seriearkiv', 'comicinfo metadata'],
    description: `
      <p>PDF till CBZ är framtaget för serieläsare och digitala e-boksarkivarier. Verktyget återger varje sida i dina PDF-volymer som högupplöst grafik och paketerar dem i ett standardiserat Comic Book ZIP-arkiv (.cbz).</p>
      <p>För att slippa tidsödande manuell taggning i program som Calibre, Komga, Kavita eller CDisplayEx genererar och bäddar verktyget automatiskt in både <strong>ComicInfo.xml</strong> och <strong>metadata.opf</strong>, samtidigt som en standardiserad <strong>ComicBookInfo JSON</strong>-post skrivs direkt i ZIP-filens kommentar.</p>
      <p>Du får full kontroll med reglage för bildkomprimering, skalning av sidmått, läsriktning från höger till vänster (mangaläge) och högkontrastfiltrering i gråskala.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp serie-PDF', description: 'Dra och släpp din PDF-fil med serier, konstbok eller manga.' },
      { step: 2, title: 'Fyll i seriemetadata', description: 'Ange serie, volym, titel, författare och förlag, och välj layout eller gråskaleoptimering.' },
      { step: 3, title: 'Paketera och ladda ner', description: 'Klicka på Konvertera för att skapa din metadataberikade .cbz-fil som är direkt klar för Calibre.' },
    ],
    useCases: [
      { title: 'Paketering av skannade serier', description: 'Förvandla skannade PDF-album till kompakta, standardiserade CBZ-filer som seriebibliotek läser in automatiskt.', icon: 'book' },
      { title: 'Smidig import till Calibre', description: 'Det inbyggda metadata.opf-schemat gör att Calibre automatiskt läser in upphovspersoner och volymnummer utan manuell sökning.', icon: 'database' },
      { title: 'Anpassning för E-Ink-skärmar', description: 'Omvandla färgsidor till högkontrast-gråskala redan vid paketeringen för tydligare visning på E-Ink-skärmar och mindre filstorlek.', icon: 'eye' },
    ],
    faq: [
      { question: 'Vad är en .cbz-fil?', answer: 'En CBZ-fil är ett arkivformat för serietidningar. Internt är det ett ZIP-paket med numrerade sidbilder och strukturerade XML-filer för metadata.' },
      { question: 'Hur kompatibel är metadatan?', answer: 'Verktyget genererar och bäddar in ComicInfo.xml, metadata.opf och ZIP-filkommentarer i ett och samma steg, vilket ger bred kompatibilitet med de flesta serie- och e-boksläsare.' },
      { question: 'Varför använda gråskaleläge?', answer: 'Om du läser på en svartvit läsplatta med E-Ink (som Kindle eller Kobo) minskar gråskaleläget skuggbilder, ger skarpare kontrast och gör den färdiga CBZ-filen mindre.' },
    ],
  },


  'pdf-to-svg': {
    title: 'PDF till SVG',
    metaDescription: 'Konvertera PDF-sidor till SVG-vektorgrafik. Skarp skalbarhet i alla storlekar med export per sida.',
    keywords: ['pdf till svg', 'konvertera pdf till svg', 'vektorgrafik', 'skalbar pdf', 'svg-konverterare'],
    description: `
      <p>PDF till SVG omvandlar varje sida i ditt PDF-dokument till skalbar vektorgrafik (SVG). SVG är ett vektorformat som behåller knivskarp kvalitet vid alla zoomnivåer och utskriftsstorlekar.</p>
      <p>Till skillnad från punktgrafik (JPG, PNG) blir SVG aldrig pixlig när den förstoras. Det gör formatet perfekt för logotyper, diagram, tekniska ritningar och grafik som ska visas i olika storlekar.</p>
      <p>Förhandsgranska varje konverterad sida och ladda ner filerna en och en eller samlade i ett ZIP-arkiv. All bearbetning sker lokalt i din webbläsare för full integritet.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att bläddra och välja.' },
      { step: 2, title: 'Anpassa inställningar', description: 'Välj upplösning och ange eventuella sidintervall.' },
      { step: 3, title: 'Förhandsgranska och konvertera', description: 'Klicka på Konvertera för att bearbeta filen och klicka på miniatyrbilderna för att granska varje sida.' },
      { step: 4, title: 'Ladda ner', description: 'Ladda ner enskilda SVG-filer eller hämta alla sidor samlade i ett ZIP-arkiv.' },
    ],
    useCases: [
      { title: 'Logotyper och grafik', description: 'Exportera logotyper och vektorgrafik från PDF-filer för användning i designprogram.', icon: 'pen-tool' },
      { title: 'Tekniska diagram', description: 'Konvertera tekniska ritningar och scheman till skalbart SVG-format.', icon: 'ruler' },
      { title: 'Webbutveckling', description: 'Skapa webbanpassade SVG-filer ur PDF-innehåll för responsiva webbplatser.', icon: 'globe' },
      { title: 'Skriv ut i valfri storlek', description: 'Ta fram vektorgrafik som blir lika skarp i små som stora utskriftsformat.', icon: 'printer' },
    ],
    faq: [
      { question: 'Vad är SVG-formatet?', answer: 'SVG (Scalable Vector Graphics) är ett vektorbildformat som kan skalas till valfri storlek utan kvalitetsförlust, och används flitigt för logotyper, ikoner och webbgrafik.' },
      { question: 'Blir SVG-filen äkta vektorgrafik?', answer: 'SVG-filen återger PDF-sidan i hög upplösning, och för PDF-dokument med vektorinnehåll får du skarpa resultat i alla skalor.' },
      { question: 'Kan jag förhandsgranska före nedladdning?', answer: 'Ja! Klicka på valfri miniatyrbild för att se SVG-filen i full storlek. Du kan ladda ner enskilda sidor eller alla på en gång.' },
      { question: 'Vilken upplösning bör jag välja?', answer: 'Högre upplösning (216 eller 288 DPI) ger mer detaljrika men större SVG-filer. Välj en lägre inställning för snabbare bearbetning och mindre filer.' },
    ],
  },

  'pdf-to-greyscale': {
    title: 'PDF till gråskala',
    metaDescription: 'Konvertera färgad PDF till gråskala. Minska filstorleken och förbered för svartvit utskrift.',
    keywords: ['pdf till gråskala', 'svartvit pdf', 'ta bort färg i pdf', 'gråskala pdf'],
    description: `
      <p>PDF till gråskala omvandlar färgade PDF-dokument till gråskala (svartvitt). Det minskar filstorleken och förbereder dokumenten för svartvit utskrift.</p>
      <p>Konverteringen bevarar skarp text och tydliga bilddetaljer samtidigt som färginformationen tas bort. Perfekt för utkast och utskriftsvänliga versioner.</p>
      <p>All konvertering sker i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din färgade PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Förhandsgranska resultatet', description: 'Kontrollera i förhandsvisningen hur gråskaleversionen ser ut.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa din PDF i gråskala.' },
    ],
    useCases: [
      { title: 'Spara utskriftskostnader', description: 'Konvertera till gråskala för att undvika dyr färgutskrift.', icon: 'printer' },
      { title: 'Utkast för granskning', description: 'Skapa svartvita korrekturkopior för enkel genomgång.', icon: 'file-text' },
      { title: 'Mindre filstorlek', description: 'Minska PDF-filens storlek genom att ta bort färginformation.', icon: 'minimize-2' },
    ],
    faq: [
      { question: 'Förblir texten lättläst?', answer: 'Ja, textens skärpa och läsbarhet bevaras vid omvandlingen till gråskala.' },
      { question: 'Hur mycket mindre blir filen?', answer: 'Besparingen varierar, men färgrika dokument blir ofta 20–50 % mindre.' },
      { question: 'Kan jag konvertera enbart vissa sidor?', answer: 'Ja, du kan välja vilka sidor som ska omvandlas till gråskala.' },
    ],
  },

  'pdf-to-json': {
    title: 'PDF till JSON',
    metaDescription: 'Extrahera PDF-innehåll till JSON-format. Få ut strukturerad data ur PDF-dokument.',
    keywords: ['pdf till json', 'extrahera pdf-data', 'pdf-parser', 'strukturerad pdf-data'],
    description: `
      <p>PDF till JSON extraherar innehållet ur PDF-dokument till strukturerad JSON. Plocka ut text, metadata, sidinformation och dokumentstruktur för fortsatt bearbetning i kod eller verktyg.</p>
      <p>Perfekt för datauttag, dokumentanalys och integration av PDF-innehåll i appar och automatiserade flöden.</p>
      <p>All extrahering sker i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Välj data att extrahera', description: 'Välj vilket innehåll som ska tas med: text, metadata och struktur.' },
      { step: 3, title: 'Extrahera och ladda ner', description: 'Klicka på Extrahera för att skapa JSON-filen och ladda ner den.' },
    ],
    useCases: [
      { title: 'Dataextrahering', description: 'Plocka ut strukturerad data ur PDF-dokument.', icon: 'database' },
      { title: 'Dokumentanalys', description: 'Analysera PDF-struktur och innehåll programmatiskt.', icon: 'search' },
      { title: 'Systemintegration', description: 'Importera PDF-innehåll i andra applikationer via JSON.', icon: 'plug' },
    ],
    faq: [
      { question: 'Vilken data extraheras?', answer: 'Textinnehåll, metadata, sidmått, teckensnitt och dokumentstruktur.' },
      { question: 'Är JSON-strukturen konsekvent?', answer: 'Ja, JSON-schemat är konsekvent och väldokumenterat.' },
      { question: 'Kan jag extrahera från skannade PDF-filer?', answer: 'Skannade PDF-filer kräver OCR först. Använd vårt verktyg OCR-skanna PDF före extraheringen.' },
    ],
  },

  'pdf-to-pptx': {
    title: 'PDF till PowerPoint',
    metaDescription: 'Konvertera PDF till en PowerPoint-presentation. Varje sida blir en högupplöst presentationsbild.',
    keywords: ['pdf till pptx', 'pdf till powerpoint', 'konvertera pdf-bilder', 'pdf-presentation'],
    description: `
      <p>PDF till PowerPoint konverterar dina PDF-dokument till redigerbara presentationer i PowerPoint-format (PPTX). Varje PDF-sida omvandlas till en högupplöst presentationsbild som bevarar den visuella layouten exakt.</p>
      <p>Verktyget passar utmärkt när du vill göra om rapporter, kompendier eller andra PDF-filer till ett bildspel. Du kan välja bildupplösning (DPI) för att balansera filstorlek och skärpa.</p>
      <p>All konvertering sker lokalt i din webbläsare, så dina dokument förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja den från din enhet.' },
      { step: 2, title: 'Välj kvalitetsinställningar', description: 'Välj bildupplösning (DPI) för presentationsbilderna. Högre DPI ger bättre skärpa men större fil.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa din PowerPoint-presentation och ladda ner PPTX-filen.' },
    ],
    useCases: [
      { title: 'Skapa presentationer', description: 'Omvandla PDF-rapporter och dokument till presentationsbilder för möten.', icon: 'presentation' },
      { title: 'Utbildningsmaterial', description: 'Gör om kursmaterial i PDF-format till smidiga PowerPoint-presentationer.', icon: 'book-open' },
      { title: 'Återanvänd innehåll', description: 'Konvertera befintligt PDF-innehåll till bildspelsformat för vidare anpassning.', icon: 'refresh-cw' },
    ],
    faq: [
      { question: 'Går bilderna att redigera i PowerPoint?', answer: 'Varje bild innehåller en högupplöst återgivning av PDF-sidan, och du kan lägga till text, former och anteckningar ovanpå i PowerPoint.' },
      { question: 'Vilken DPI bör jag välja?', answer: 'Välj 150 DPI för presentationer som visas på skärm, och 300 DPI för utskrift eller maximal detaljskärpa.' },
      { question: 'Kan jag konvertera flersidiga PDF-filer?', answer: 'Ja, varje sida i din PDF blir en egen bild i PowerPoint-presentationen.' },
    ],
  },

  'pdf-to-excel': {
    title: 'PDF till Excel',
    metaDescription: 'Konvertera PDF till Excel-kalkylblad. Extrahera tabeller direkt till XLSX-format.',
    keywords: ['pdf till excel', 'pdf till xlsx', 'konvertera pdf-tabeller', 'extrahera tabeller'],
    description: `
      <p>PDF till Excel konverterar dina PDF-dokument till redigerbara kalkylblad för Microsoft Excel (XLSX). Verktyget hittar automatiskt tabeller i PDF-filen och exporterar dem till separata arbetsblad.</p>
      <p>Perfekt för att analysera ekonomirapporter, fakturor eller annan data som presenteras i tabellform. Tabellerna från varje sida ordnas prydligt i egna blad för enkel bearbetning.</p>
      <p>All konvertering sker lokalt i din webbläsare, så din data förblir privat och säker.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Bearbeta', description: 'Verktyget identifierar och extraherar tabellerna automatiskt.' },
      { step: 3, title: 'Ladda ner Excel-fil', description: 'Ladda ner din Excel-fil med alla extraherade tabeller.' },
    ],
    useCases: [
      { title: 'Ekonomisk analys', description: 'Konvertera kontoutdrag och fakturor till Excel för analys och uppföljning.', icon: 'trending-up' },
      { title: 'Datauttag', description: 'Hämta datatabeller från forskningsrapporter och underlag.', icon: 'database' },
      { title: 'Lager- och inventariehantering', description: 'Gör om lagerlistor i PDF till redigerbara kalkylblad.', icon: 'clipboard' },
    ],
    faq: [
      { question: 'Hur hanteras tabeller över flera sidor?', answer: 'Tabeller som hittas på respektive sida placeras på motsvarande blad i Excel-filen.' },
      { question: 'Vad händer om inga tabeller hittas?', answer: 'Ett informationsblad skapas som anger att inga tabeller kunde hittas i dokumentet.' },
      { question: 'Bevaras formateringen?', answer: 'Själva datan bevaras, medan mer komplex visuell formatering kan förenklas för att passa kalkylbladsformatet.' },
    ],
  },

  // ==================== ORGANISERA OCH HANTERA ====================
  'ocr-pdf': {
    title: 'OCR-skanna PDF',
    metaDescription: 'Gör skannade PDF-filer sökbara med textigenkänning (OCR). Extrahera text ur bilder och skannade dokument.',
    keywords: ['ocr pdf', 'ocr-skanna pdf', 'textigenkänning', 'sökbar pdf', 'skanna till text'],
    description: `
      <p>OCR-skanna PDF använder optisk teckenigenkänning (OCR) för att läsa av text i skannade dokument och bilder i PDF-filer. Gör bildbaserade PDF-dokument sökbara och gör texten möjlig att markera och kopiera.</p>
      <p>Stöd för över hundra språk ger träffsäker textigenkänning oavsett vilket språk dokumentet är skrivet på. Originallayouten bevaras samtidigt som ett osynligt, sökbart textlager läggs till.</p>
      <p>All OCR-bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp skannad PDF', description: 'Dra och släpp din skannade PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Välj språk', description: 'Välj dokumentets språk för bästa möjliga textigenkänning.' },
      { step: 3, title: 'Bearbeta och ladda ner', description: 'Klicka på Bearbeta för att köra OCR och ladda ner den sökbara PDF-filen.' },
    ],
    useCases: [
      { title: 'Digitalisera arkiv', description: 'Gör skannade dokumentarkiv sökbara och lätta att hitta i.', icon: 'archive' },
      { title: 'Sök i dokument', description: 'Gör det möjligt att söka efter ord och fraser i skannade handlingar.', icon: 'search' },
      { title: 'Extrahera text', description: 'Plocka ut redigerbar text ur skannade dokument.', icon: 'type' },
    ],
    faq: [
      { question: 'Vilka språk stöds?', answer: 'Över 100 språk stöds, däribland svenska, engelska, tyska, franska, kinesiska, japanska och koreanska.' },
      { question: 'Bevaras den ursprungliga layouten?', answer: 'Ja, den visuella originallayouten behålls oförändrad medan ett sökbart textlager läggs till.' },
      { question: 'Hur träffsäker är textigenkänningen?', answer: 'Precisionen beror på skanningens kvalitet, men ligger normalt över 95 % för tydliga dokument.' },
    ],
  },

  'alternate-merge': {
    title: 'Slå ihop PDF växelvis',
    metaDescription: 'Slå ihop två PDF-filer genom att varva sidorna. Kombinera skannade fram- och baksidor till ett komplett dokument.',
    keywords: ['slå ihop pdf växelvis', 'varva pdf-sidor', 'kombinera skanningar', 'fram- och baksida pdf'],
    description: `
      <p>Slå ihop PDF växelvis kombinerar två PDF-dokument genom att lägga sidorna varannan gång. Det är idealiskt när du har skannat fram- och baksidor i två separata filer och vill samla dem i rätt ordning.</p>
      <p>Ladda upp två PDF-filer så varvar verktyget automatiskt en sida från varje fil. Du kan även vända sidordningen på ett av dokumenten om baksidorna skannats bakifrån och framåt.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp två PDF-filer', description: 'Ladda upp PDF-filen med framsidor och PDF-filen med baksidor.' },
      { step: 2, title: 'Anpassa sidordningen', description: 'Välj om det andra dokumentet ska vändas för bakifrån-skannade sidor.' },
      { step: 3, title: 'Slå ihop och ladda ner', description: 'Klicka på Slå ihop för att varva sidorna och ladda ner resultatet.' },
    ],
    useCases: [
      { title: 'Dubbelsidig skanning', description: 'Sammanfoga separat skannade fram- och baksidor till rätt sidordning.', icon: 'copy' },
      { title: 'Dokumentsammanställning', description: 'Varva sidor från två relaterade dokument i en gemensam fil.', icon: 'layers' },
      { title: 'Bokskanning', description: 'Kombinera skanningar av udda och jämna sidor till kompletta böcker.', icon: 'book' },
    ],
    faq: [
      { question: 'Vad händer om dokumenten har olika antal sidor?', answer: 'De överskjutande sidorna från det längre dokumentet läggs till i slutet.' },
      { question: 'Kan jag vända sidordningen?', answer: 'Ja, du kan vända ordningen på vilket som helst av de två dokumenten före sammanslagningen.' },
      { question: 'Hur skiljer sig detta från vanlig sammanslagning?', answer: 'Vanlig sammanslagning lägger hela dokument efter varandra, medan växelvis sammanslagning varvar enskilda sidor.' },
    ],
  },

  'add-attachments': {
    title: 'Lägg till bilagor',
    metaDescription: 'Bädda in filer i PDF-dokument. Bifoga valfria filtyper direkt i dina PDF-filer.',
    keywords: ['pdf-bilagor', 'bädda in filer i pdf', 'bifoga filer till pdf', 'pdf-portfölj'],
    description: `
      <p>Med Lägg till bilagor kan du bädda in valfria filtyper direkt i ett PDF-dokument. Bifoga kalkylblad, bilder, källfiler eller kompletterande handlingar för att skapa ett samlat dokumentpaket.</p>
      <p>Bilagorna lagras inuti PDF-filen och kan öppnas eller sparas ner av mottagaren i en vanlig PDF-läsare. Perfekt när relaterade filer ska hållas ihop.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina filer förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Lägg till bilagor', description: 'Välj de filer du vill bädda in i PDF-dokumentet.' },
      { step: 3, title: 'Spara och ladda ner', description: 'Klicka på Spara för att bädda in bilagorna och ladda ner filen.' },
    ],
    useCases: [
      { title: 'Projektpaket', description: 'Paketera projektfiler tillsammans med tillhörande PDF-dokumentation.', icon: 'package' },
      { title: 'Rapportutskick', description: 'Bifoga rådata och underlag direkt i din PDF-rapport.', icon: 'paperclip' },
      { title: 'Avtalspaket', description: 'Samla kompletterande handlingar tillsammans med huvudavtalet.', icon: 'file-text' },
    ],
    faq: [
      { question: 'Vilka filtyper kan bifogas?', answer: 'Alla filtyper kan bäddas in som bilagor i en PDF.' },
      { question: 'Finns det någon storleksgräns?', answer: 'Den totala storleken på PDF-filen inklusive bilagor bör inte överstiga 500 MB.' },
      { question: 'Kan mottagare extrahera bilagorna?', answer: 'Ja, inbäddade bilagor kan öppnas och sparas ner i vanliga PDF-läsare.' },
    ],
  },

  'extract-attachments': {
    title: 'Extrahera bilagor',
    metaDescription: 'Extrahera inbäddade filer ur PDF-dokument. Ladda ner alla bilagor från dina PDF-filer.',
    keywords: ['extrahera bilagor', 'pdf-bilagor', 'ladda ner inbäddade filer', 'pdf-extrahering'],
    description: `
      <p>Extrahera bilagor hämtar ut alla inbäddade filer från dina PDF-dokument. Ladda ner bilagorna en och en eller samlade i ett ZIP-arkiv.</p>
      <p>Perfekt när du snabbt vill komma åt källfiler, databilagor eller kompletterande underlag som ligger inbäddade i ett PDF-paket.</p>
      <p>All extrahering sker i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Visa bilagor', description: 'Se en lista över alla filer som finns inbäddade i PDF-dokumentet.' },
      { step: 3, title: 'Extrahera och ladda ner', description: 'Ladda ner enskilda filer eller hämta alla som ett ZIP-arkiv.' },
    ],
    useCases: [
      { title: 'Kom åt källfiler', description: 'Plocka ut ursprungliga datafiler ur PDF-rapporter.', icon: 'download' },
      { title: 'Hämta bilagor', description: 'Extrahera inbäddade filer från sammansatta PDF-paket.', icon: 'folder-open' },
      { title: 'Gruppextrahering', description: 'Extrahera bilagor från flera PDF-filer samtidigt.', icon: 'layers' },
    ],
    faq: [
      { question: 'Vad händer om det inte finns några bilagor?', answer: 'Verktyget meddelar om inga inbäddade filer hittades i dokumentet.' },
      { question: 'Stöds alla typer av bilagor?', answer: 'Ja, alla inbäddade filtyper kan extraheras.' },
      { question: 'Kan jag extrahera från flera PDF-filer?', answer: 'Ja, du kan bearbeta flera PDF-filer och ladda ner alla bilagor på en gång.' },
    ],
  },

  'extract-images': {
    title: 'Extrahera bilder ur PDF',
    metaDescription: 'Extrahera alla inbäddade bilder från PDF-filer. Ladda ner en och en eller som ett ZIP-arkiv. Filtrera bort små bilder automatiskt.',
    keywords: ['extrahera pdf-bilder', 'bildextrahering pdf', 'hämta bilder ur pdf', 'ladda ner pdf-bilder', 'pdf till bilder'],
    description: `
      <p>Extrahera bilder ur PDF hämtar ut alla inbäddade bilder från dina PDF-dokument. Ladda ner högupplösta bilder en och en eller samlade i ett smidigt ZIP-arkiv.</p>
      <p>Verktyget filtrerar automatiskt bort små bilder som ikoner och dekorationer utifrån valbara storleksgränser. Bearbeta flera PDF-filer samtidigt för effektiv gruppextrahering.</p>
      <p>All extrahering sker i din webbläsare, så dina dokument förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp dina PDF-filer', description: 'Dra och släpp en eller flera PDF-filer, eller klicka för att välja från din enhet.' },
      { step: 2, title: 'Ställ in filter', description: 'Ange minsta bredd, höjd och filstorlek för att filtrera bort oönskade småbilder.' },
      { step: 3, title: 'Extrahera bilder', description: 'Klicka på Extrahera för att hitta alla inbäddade bilder i dina PDF-filer.' },
      { step: 4, title: 'Ladda ner', description: 'Ladda ner enskilda bilder eller hämta alla samlade i ett ZIP-arkiv.' },
    ],
    useCases: [
      { title: 'Rädda foton', description: 'Plocka ut foton och bilder ur PDF-dokument för återanvändning eller arkivering.', icon: 'image' },
      { title: 'Samla bildmaterial', description: 'Hämta all grafik och alla bilder ur rapporter, presentationer och broschyrer.', icon: 'folder' },
      { title: 'Återanvänd innehåll', description: 'Extrahera bilder från PDF-filer för användning i andra dokument, på webben eller i presentationer.', icon: 'refresh-cw' },
    ],
    faq: [
      { question: 'I vilka bildformat extraheras bilderna?', answer: 'Bilderna extraheras i sitt ursprungsformat (JPEG, PNG med mera) när det är möjligt, eller konverteras till PNG för rå bilddata.' },
      { question: 'Varför saknas vissa bilder?', answer: 'Små bilder under storleksgränsen filtreras bort. Justera filterinställningarna om du även vill få med mindre bilder.' },
      { question: 'Fungerar det med skannade PDF-filer?', answer: 'Skannade PDF-filer innehåller vanligen en stor bild per sida. För sidvis bildkonvertering passar verktyget PDF till JPG eller PDF till PNG bättre.' },
    ],
  },

  'edit-attachments': {
    title: 'Redigera bilagor',
    metaDescription: 'Hantera bilagor i PDF-filer. Visa, byt namn på och ta bort inbäddade filer.',
    keywords: ['redigera bilagor', 'hantera pdf-filer', 'ta bort bilagor', 'byt namn på bilagor'],
    description: `
      <p>Med Redigera bilagor hanterar du inbäddade filer i dina PDF-dokument. Se alla bilagor, byt namn på dem eller ta bort filer som inte längre behövs.</p>
      <p>Perfekt när du vill städa upp PDF-paket eller uppdatera bilagsnamn före utskick och delning.</p>
      <p>All redigering sker i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Hantera bilagor', description: 'Granska, byt namn på eller ta bort inbäddade filer.' },
      { step: 3, title: 'Spara och ladda ner', description: 'Klicka på Spara för att verkställa ändringarna och ladda ner filen.' },
    ],
    useCases: [
      { title: 'Städa PDF-paket', description: 'Ta bort onödiga bilagor ur sammansatta PDF-dokument.', icon: 'trash-2' },
      { title: 'Byt filnamn', description: 'Ge inbäddade bilagor tydligare namn.', icon: 'edit' },
      { title: 'Granska innehåll', description: 'Kontrollera vilka filer som är inbäddade innan dokumentet delas.', icon: 'eye' },
    ],
    faq: [
      { question: 'Kan jag lägga till nya bilagor här?', answer: 'Använd verktyget Lägg till bilagor för att bädda in nya filer.' },
      { question: 'Är borttagningen permanent?', answer: 'Ja, borttagna bilagor kan inte återskapas ur den nya filen.' },
      { question: 'Kan jag förhandsgranska bilagor?', answer: 'Du kan se filnamn och storlekar; använd Extrahera bilagor för att öppna och se innehållet.' },
    ],
  },

  'divide-pages': {
    title: 'Dela upp sidor',
    metaDescription: 'Dela PDF-sidor i flera delar. Skär sidor vågrätt, lodrätt eller i rutnät.',
    keywords: ['dela upp pdf-sidor', 'dela sida', 'skär pdf-sida', 'sidsektioner'],
    description: `
      <p>Dela upp sidor delar enskilda PDF-sidor i flera separata delar. Skär sidor vågrätt, lodrätt eller i ett rutnät för att skapa flera mindre sidor av en enda.</p>
      <p>Perfekt för att skilja åt uppslag och skannade sidor med flera objekt på samma ark, eller för att dela storformatsidor i standardstorlekar.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Välj uppdelning', description: 'Välj vågrät, lodrät eller rutnätsbaserad uppdelning och ange antal delar.' },
      { step: 3, title: 'Dela upp och ladda ner', description: 'Klicka på Dela upp för att skära sidorna och ladda ner resultatet.' },
    ],
    useCases: [
      { title: 'Dela skannade uppslag', description: 'Separera skannade sidor som rymmer två uppslagssidor eller flera dokument.', icon: 'scissors' },
      { title: 'Anpassa storformatsidor', description: 'Dela stora sidor i standardformat som A4.', icon: 'maximize-2' },
      { title: 'Skapa kort', description: 'Dela upp ark i kortstora sektioner för enkel utskrift.', icon: 'grid' },
    ],
    faq: [
      { question: 'Kan jag dela i olika stora delar?', answer: 'Just nu skapas lika stora delar. Använd Beskär PDF om du behöver anpassade utsnitt.' },
      { question: 'Vad händer med innehåll som hamnar på skärlinjen?', answer: 'Innehållet delas exakt längs skärlinjen, så kontrollera att viktigt innehåll inte ligger precis över gränsen.' },
      { question: 'Kan jag dela upp bara vissa sidor?', answer: 'Ja, du kan välja vilka sidor som ska delas upp.' },
    ],
  },

  'add-blank-page': {
    title: 'Lägg till tom sida',
    metaDescription: 'Infoga tomma sidor i PDF-dokument. Lägg till blanka sidor på valfri plats.',
    keywords: ['lägg till tom sida', 'infoga sida pdf', 'blank sida pdf', 'infoga tom sida'],
    description: `
      <p>Med Lägg till tom sida infogar du tomma sidor på valfri plats i ditt PDF-dokument. Lägg in sidor före, efter eller mellan befintliga sidor med valfri sidstorlek.</p>
      <p>Perfekt när du vill skapa utrymme för anteckningar, infoga skiljeblad mellan avsnitt eller förbereda dokument för dubbelsidig utskrift.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Välj placering', description: 'Ange var de tomma sidorna ska infogas och hur många du vill lägga till.' },
      { step: 3, title: 'Lägg till och ladda ner', description: 'Klicka på Lägg till för att infoga sidorna och ladda ner filen.' },
    ],
    useCases: [
      { title: 'Utrymme för anteckningar', description: 'Infoga tomma sidor för handskrivna anteckningar.', icon: 'edit-3' },
      { title: 'Avsnittsavdelare', description: 'Lägg in tomma skiljeblad mellan kapitel och avsnitt.', icon: 'minus' },
      { title: 'Dubbelsidig utskrift', description: 'Infoga blanka sidor så att nya kapitel alltid hamnar på högersida vid duplexutskrift.', icon: 'printer' },
    ],
    faq: [
      { question: 'Kan jag välja sidstorlek?', answer: 'Ja, de tomma sidorna kan matcha befintliga sidor eller få egna mått.' },
      { question: 'Kan jag lägga till flera tomma sidor samtidigt?', answer: 'Ja, du kan infoga valfritt antal tomma sidor på en gång.' },
      { question: 'Kan jag lägga till färgade sidor?', answer: 'Använd verktyget Bakgrundsfärg efter att du har infogat de tomma sidorna om du vill färglägga dem.' },
    ],
  },

  'reverse-pages': {
    title: 'Omvänd sidordning',
    metaDescription: 'Vänd sidordningen i en PDF. Lägg sidorna baklänges från sista sidan till den första.',
    keywords: ['omvänd pdf', 'vänd sidordning', 'invertera sidordning', 'baklänges pdf'],
    description: `
      <p>Omvänd sidordning vänder ordningen på sidorna i ditt PDF-dokument, så att sista sidan hamnar först och första sidan sist. Praktiskt för dokument som skannats baklänges eller för särskilda utskriftsbehov.</p>
      <p>Verktyget kan vända hela dokumentet eller bara ett valt sidintervall, och bevarar allt innehåll och all formatering.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Välj sidor', description: 'Välj om alla sidor eller ett visst sidintervall ska vändas.' },
      { step: 3, title: 'Vänd och ladda ner', description: 'Klicka på Vänd sidordning och ladda ner ditt dokument.' },
    ],
    useCases: [
      { title: 'Rätta felaktig skanningsordning', description: 'Rätta till buntar med dokument som råkat skannas i omvänd ordning.', icon: 'refresh-cw' },
      { title: 'Utskriftsförberedelse', description: 'Vänd sidordningen för skrivare eller efterbehandling som kräver omvänd följd.', icon: 'printer' },
      { title: 'Snabb omstrukturering', description: 'Vänd snabbt ett dokuments ordning inför granskning.', icon: 'arrow-up-down' },
    ],
    faq: [
      { question: 'Uppdateras bokmärken?', answer: 'Ja, bokmärkena uppdateras så att de pekar till rätt sidor efter vändningen.' },
      { question: 'Kan jag vända bara vissa sidor?', answer: 'Ja, du kan välja ett specifikt sidintervall som ska vändas.' },
      { question: 'Är det samma sak som att rotera?', answer: 'Nej, omvänd sidordning ändrar ordningsföljden på sidorna, medan rotation vrider sidornas orientering.' },
    ],
  },

  'rotate-pdf': {
    title: 'Rotera PDF',
    metaDescription: 'Rotera PDF-sidor. Vrid sidor 90, 180 eller 270 grader.',
    keywords: ['rotera pdf', 'vrid pdf-sidor', 'pdf-rotation', 'rätta sidorientering'],
    description: `
      <p>Med Rotera PDF vrider du sidor i ditt dokument 90, 180 eller 270 grader. Rätta enkelt till sidor som skannats på fel håll, vrid liggande sidor eller anpassa riktningen för bekvämare läsning.</p>
      <p>Rotera alla sidor på en gång eller välj enskilda sidor att vrida individuellt. Allt innehåll och all formatering bevaras oförändrade.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Välj rotation', description: 'Välj rotationsvinkel och vilka sidor som ska roteras.' },
      { step: 3, title: 'Rotera och ladda ner', description: 'Klicka på Rotera för att spara ändringarna och ladda ner filen.' },
    ],
    useCases: [
      { title: 'Rätta skanningar', description: 'Korrigera orienteringen på dokument som skannats upp och ner eller på snedden.', icon: 'rotate-cw' },
      { title: 'Liggande sidor', description: 'Vrid liggande sidor så att de blir bekväma att läsa på skärmen.', icon: 'monitor' },
      { title: 'Blandad orientering', description: 'Gör sidriktningen enhetlig i dokument med blandade stående och liggande sidor.', icon: 'layout' },
    ],
    faq: [
      { question: 'Kan jag rotera olika sidor olika mycket?', answer: 'Ja, du kan tillämpa olika rotationer på olika sidor.' },
      { question: 'Påverkar rotationen utskriftskvaliteten?', answer: 'Nej, rotationen bevarar originalkvaliteten på allt innehåll.' },
      { question: 'Kan jag rotera med valfria gradtal?', answer: 'Det här verktyget roterar i steg om 90 grader (90, 180, 270). För valfria gradtal använder du Rotera med valfri vinkel.' },
    ],
  },

  'overlay-pdf': {
    title: 'Överlagra PDF',
    metaDescription: 'Lägg sidor från en PDF ovanpå eller under en annan PDF. Perfekt för stämplar, brevpapper och layoutkomposition.',
    keywords: ['överlagra pdf', 'underlagra pdf', 'stämpla pdf', 'brevpapper pdf', 'kombinera lager'],
    description: `
      <p>Med Överlagra PDF kan du lägga sidor från ett PDF-dokument ovanpå eller bakom ett annat PDF-dokument. Det passar utmärkt för brevpapper, bakgrundsrutnät, vattenstämplar eller för att kombinera layoututkast.</p>
      <p>Verktyget stöder både överlagring (lagret hamnar överst) och underlagring (lagret hamnar underst). Du kan välja särskilda målsidor eller låta ett kortare lagerdokument upprepas automatiskt över hela grundfilen.</p>
      <p>All bearbetning sker helt lokalt i din webbläsare, vilket ger full säkerhet och integritet.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp huvud-PDF', description: 'Dra och släpp ditt huvuddokument i PDF-format.' },
      { step: 2, title: 'Ladda upp lager-PDF', description: 'Välj den PDF-fil som ska fungera som över- eller underliggande lager.' },
      { step: 3, title: 'Konfigurera lagring', description: 'Välj överlagring eller underlagring, ange sidintervall och välj om lagret ska upprepas.' },
      { step: 4, title: 'Sammanställ och ladda ner', description: 'Klicka på Bearbeta och ladda ner den färdiga lagrade PDF-filen.' },
    ],
    useCases: [
      { title: 'Företagets brevpapper', description: 'Lägg fakturatext ovanpå din färdiga brevpappersmall.', icon: 'file-text' },
      { title: 'Vattenstämplar och sigill', description: 'Lägg säkerhetsstämplar, sigill eller bakgrunder över hela dokument.', icon: 'shield' },
      { title: 'Ritningar och stödlinjer', description: 'Kombinera ritningsmallar eller layoutrutnät bakom textblock.', icon: 'layout' },
    ],
    faq: [
      { question: 'Vad är skillnaden mellan överlagring och underlagring?', answer: 'Överlagring placerar lagret ovanpå huvudinnehållet. Underlagring placerar det längst bak, som en bakgrundsmall.' },
      { question: 'Kan lagret upprepas automatiskt?', answer: 'Ja, om lagerfilen har färre sidor än grunddokumentet kan du aktivera upprepning så att den cyklas (t.ex. sida 1, 2, 1, 2) över alla sidor.' },
      { question: 'Stöds sidintervall?', answer: 'Ja, du kan rikta in dig på specifika sidor med intervall som "1-5", "odd", "even" eller kommaseparerade sidlistor.' },
    ],
  },

  'timestamp-pdf': {
    title: 'Tidsstämpla PDF',
    metaDescription: 'Lägg till betrodda RFC 3161-tidsstämplar i PDF-dokument. Bevisa att ett dokument existerade vid en viss tidpunkt utan eget certifikat.',
    keywords: ['tidsstämpla pdf', 'rfc 3161', 'tsa-server', 'betrodd tidsstämpling', 'existensbevis'],
    description: `
      <p>Tidsstämpla PDF lägger till betrodda tidsstämplar enligt RFC 3161 i dina PDF-dokument med hjälp av externa tidsstämplingsmyndigheter (TSA). Det ger ett kryptografiskt bevis på att dokumentet existerade i exakt oförändrat skick vid en specifik tidpunkt.</p>
      <p>Välj bland globalt betrodda TSA-servrar som DigiCert, Sectigo, SSL.com, FreeTSA eller MeSign. Du behöver inget personligt signeringscertifikat för att skydda dokumentet mot framtida invändningar.</p>
      <p>Endast en lokal kryptografisk hash skickas till tidsstämplingsservern, så själva dokumentinnehållet förblir helt konfidentiellt.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF-dokument', description: 'Välj den PDF-fil du vill förse med en tidsstämpel.' },
      { step: 2, title: 'Välj TSA-server', description: 'Välj en betrodd global tidsstämplingsmyndighet i listan.' },
      { step: 3, title: 'Tidsstämpla och ladda ner', description: 'Klicka på Tidsstämpla för att hämta ett signerat tidsstämpelsvar från TSA och bädda in det i filen.' },
    ],
    useCases: [
      { title: 'Immateriella rättigheter', description: 'Skapa tydliga prioritetsbevis för patentutkast, idéer och verk före publicering.', icon: 'lightbulb' },
      { title: 'Finansiell revision', description: 'Ge verifierbar och manipuleringssäker loggning av bokföringsarkiv och bokslut.', icon: 'activity' },
      { title: 'Juridiska avtal', description: 'Lås avtal med en betrodd tidpunkt för att förhindra tvister om bakåtdatering.', icon: 'file-check' },
    ],
    faq: [
      { question: 'Vad är en betrodd tidsstämpel (RFC 3161)?', answer: 'En RFC 3161-tidsstämpel är ett kryptografiskt signerat intyg från en betrodd tredje part (TSA) som knyter en dokumentsignatur (hash) till en verifierad tidskälla.' },
      { question: 'Behöver jag ett digitalt certifikat?', answer: 'Nej, den kryptografiska signaturen utfärdas direkt av den betrodda TSA-servern, så du behöver inget eget certifikat.' },
      { question: 'Ser TSA-servern innehållet i mitt dokument?', answer: 'Aldrig. Verktyget skickar bara en SHA-256-hash av dokumentet till TSA-servern, så själva filen lämnar aldrig din enhet.' },
    ],
  },

  'add-page-labels': {
    title: 'Lägg till sidetiketter',
    metaDescription: 'Skapa anpassade sidetiketter i PDF-katalogen. Stöd för romerska siffror, prefix och sammansatta sidintervall.',
    keywords: ['pdf sidetiketter', 'romerska siffror pdf', 'sidprefix pdf', 'pdf-paginering', 'pdf-indexering'],
    description: `
      <p>Med Lägg till sidetiketter kan du skriva anpassad sidetikettsmetadata (<code>/PageLabels</code>) direkt i PDF-filens rotkatalog. Det styr hur sidorna numreras i sidopanelen och sidväljaren i PDF-läsare — till exempel romerska siffror för förord, arabiska siffror för huvudtexten eller egna prefix som A-0 och A-1 för bilagor.</p>
      <p>Du kan kombinera flera regler utan krångel. Verktyget använder en <strong>algoritm för uppdelning av skilda sidintervall</strong> som även klarar alternerande mönster (t.ex. en stil på udda sidor och en annan på jämna) utan att formatering läcker över till odefinierade sidor.</p>
      <p>All bearbetning sker helt lokalt i din webbläsare för fullständig dataintegritet.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF-dokument', description: 'Välj det PDF-dokument som du vill ge anpassade sidetiketter.' },
      { step: 2, title: 'Skapa etikettregler', description: 'Lägg till en eller flera regler med sidintervall (t.ex. "1-5", "odd" eller kommaseparerade listor), prefix, stil och startvärde.' },
      { step: 3, title: 'Förhandsgranska och ladda ner', description: 'Kontrollera listan över genererade sidetiketter i realtid, och spara sedan din uppdaterade PDF.' },
    ],
    useCases: [
      { title: 'Akademiska avhandlingar', description: 'Använd gemena romerska siffror (i, ii, iii) för inledningssidor och växla till vanliga siffror för huvudkapitlen.', icon: 'book' },
      { title: 'Prefix för tekniska ritningar', description: 'Lägg till systemkoder (som "A-1" och "M-5") som sidetikettprefix så att teamet hittar rätt ritning på sekunder.', icon: 'layout' },
      { title: 'Alternerande sidlayouter', description: 'Tillämpa exakta sidetiketter på udda/jämna sekvenser eller osammanhängande avsnitt.', icon: 'shuffle' },
    ],
    faq: [
      { question: 'Vad är skillnaden mellan sidetiketter och sidnummer?', answer: 'Vanliga sidnummer ritas som synlig text direkt på sidan (och syns vid utskrift). Sidetiketter är i stället strukturell metadata i PDF-katalogen som styr vad som visas under miniatyrbilder och i sidhoppsfältet i program som Adobe Acrobat och Apple Preview.' },
      { question: 'Vad händer om jag lämnar sidintervallet tomt?', answer: 'Om sidintervallet lämnas tomt tillämpas regeln på alla sidor i dokumentet.' },
      { question: 'Hur hanteras överlappande regler?', answer: 'Reglerna utvärderas i den ordning de ligger. Om en senare regel överlappar en tidigare har den senare företräde för berörda sidor.' },
    ],
  },

  'n-up-pdf': {
    title: 'Flera sidor per ark (N-up)',
    metaDescription: 'Placera flera PDF-sidor på samma ark. Skapa 2-up-, 4-up- eller egna rutnätslayouter.',
    keywords: ['n-up pdf', 'flera sidor per ark', '2 sidor per ark', 'utskjutning pdf'],
    description: `
      <p>Med Flera sidor per ark (N-up) placerar du flera sidor på ett och samma ark i layouter som 2-up, 4-up, 6-up, 9-up eller helt egna rutnät. Perfekt för att spara papper vid utskrift eller ta fram kompakta åhörarkopior.</p>
      <p>Välj bland färdiga layouter eller bygg en egen uppställning. Verktyget skalar och placerar sidorna automatiskt för ett prydligt resultat.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Välj layout', description: 'Välj 2-up, 4-up, 6-up, 9-up eller ett anpassat rutnät.' },
      { step: 3, title: 'Skapa och ladda ner', description: 'Klicka på Skapa för att generera din N-up-PDF och ladda ner den.' },
    ],
    useCases: [
      { title: 'Spara papper', description: 'Skriv ut flera sidor per ark för att minska pappersåtgången.', icon: 'leaf' },
      { title: 'Skapa åhörarkopior', description: 'Gör smidiga utdelningsblad av presentationsbilder.', icon: 'file-text' },
      { title: 'Korrekturläs dokument', description: 'Skriv ut dokument i förminskad översikt för enkel granskning.', icon: 'eye' },
    ],
    faq: [
      { question: 'Vilka layouter finns?', answer: '2-up, 4-up, 6-up, 9-up samt anpassade rutnätslayouter finns tillgängliga.' },
      { question: 'Kan jag lägga till ramar mellan sidorna?', answer: 'Ja, du kan lägga till ramar och mellanrum mellan de placerade sidorna.' },
      { question: 'Behålls läsordningen?', answer: 'Ja, sidorna ordnas i naturlig läsordning (från vänster till höger, uppifrån och ner).' },
    ],
  },

  'combine-single-page': {
    title: 'Slå ihop till en sida',
    metaDescription: 'Foga samman alla PDF-sidor till en enda sammanhängande sida. Skapa skrollbara ensidiga dokument.',
    keywords: ['slå ihop sidor', 'ensidig pdf', 'sammanhängande pdf', 'lång sida pdf'],
    description: `
      <p>Slå ihop till en sida fogar samman alla sidor i din PDF till en enda lång, sammanhängande sida. Skapa skrollbara dokument som passar utmärkt för skärmläsning och webbvisning.</p>
      <p>Sidorna sätts ihop lodrätt med valfritt mellanrum, vilket ger en enda lång sida med hela innehållet.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Ange mellanrum', description: 'Välj avståndet mellan de sammanfogade sidorna.' },
      { step: 3, title: 'Slå ihop och ladda ner', description: 'Klicka på Slå ihop för att skapa din ensidiga PDF.' },
    ],
    useCases: [
      { title: 'Webbdokument', description: 'Skapa skrollbara PDF-dokument för smidig visning på webben.', icon: 'globe' },
      { title: 'Sammanhängande läsning', description: 'Gör om sidindelade dokument till ett obrutet läsflöde.', icon: 'scroll' },
      { title: 'Längre texter', description: 'Foga samman sidor för sömlös läsning utan sidbrytningar.', icon: 'file-text' },
    ],
    faq: [
      { question: 'Finns det någon sidgräns?', answer: 'Mycket långa dokument kan begränsas av webbläsarens tillgängliga minne.' },
      { question: 'Kan jag lägga till avskiljare mellan sidorna?', answer: 'Ja, du kan lägga till mellanrum eller avdelningslinjer mellan ursprungssidorna.' },
      { question: 'Passar detta för utskrift?', answer: 'Resultatet är främst tänkt för skärmvisning. För utskriftslayouter passar verktyget Flera sidor per ark (N-up) bättre.' },
    ],
  },

  'view-metadata': {
    title: 'Visa metadata',
    metaDescription: 'Visa dokumentegenskaper för PDF-filer. Se författare, titel, datum och annan metadata.',
    keywords: ['pdf-metadata', 'dokumentegenskaper', 'pdf-info', 'visa pdf-detaljer'],
    description: `
      <p>Visa metadata listar alla dokumentegenskaper och all metadata i dina PDF-filer. Granska författare, titel, ämne, nyckelord, skapandedatum, ändringsdatum och mycket mer.</p>
      <p>Praktiskt när du vill granska filer, kontrollera teknisk information eller verifiera ett dokuments ursprung.</p>
      <p>All visning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Granska egenskaper', description: 'Se all metadata presenterad i en tydlig och strukturerad översikt.' },
      { step: 3, title: 'Exportera vid behov', description: 'Exportera gärna metadatan som JSON om du behöver spara den.' },
    ],
    useCases: [
      { title: 'Dokumentgranskning', description: 'Kontrollera dokumentegenskaper för regelefterlevnad och kvalitetssäkring.', icon: 'clipboard-check' },
      { title: 'Verifiera äkthet', description: 'Kontrollera skapandedatum, programvara och författaruppgifter.', icon: 'shield' },
      { title: 'Filinformation', description: 'Få snabb och detaljerad överblick över en PDF-fil.', icon: 'info' },
    ],
    faq: [
      { question: 'Vilken metadata visas?', answer: 'Titel, författare, ämne, nyckelord, skapare, producent, datum och PDF-version.' },
      { question: 'Kan jag redigera metadata här?', answer: 'Använd verktyget Redigera metadata om du vill ändra dokumentets egenskaper.' },
      { question: 'Visas även XMP-metadata?', answer: 'Ja, både standardmetadata och XMP-metadata visas.' },
    ],
  },

  'edit-metadata': {
    title: 'Redigera metadata',
    metaDescription: 'Redigera dokumentegenskaper i PDF-filer. Ändra titel, författare, ämne, nyckelord samt skapande- och ändringsdatum.',
    keywords: ['redigera pdf-metadata', 'ändra pdf-egenskaper', 'pdf-författare', 'dokumentinfo', 'pdf skapandedatum', 'pdf ändringsdatum'],
    description: `
      <p>Med Redigera metadata kan du ändra dokumentegenskaperna i dina PDF-filer. Uppdatera titel, författare, ämne, nyckelord, skapare, producent och dokumentdatum.</p>
      <p>Du kan ange egna skapande- och ändringsdatum — perfekt för att rätta till felaktig dokumentinfo, ange rätt upphovsperson eller förbereda filer inför publicering.</p>
      <p>All redigering sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Redigera egenskaper och datum', description: 'Ändra titel, författare, ämne, nyckelord, skapandedatum, ändringsdatum och övriga fält.' },
      { step: 3, title: 'Spara och ladda ner', description: 'Klicka på Spara för att verkställa ändringarna och ladda ner din uppdaterade PDF.' },
    ],
    useCases: [
      { title: 'Ange rätt upphov', description: 'Lägg in korrekta uppgifter om författare och skapare.', icon: 'user' },
      { title: 'Sökmotoroptimering', description: 'Lägg till nyckelord och beskrivningar för bättre sökbarhet.', icon: 'search' },
      { title: 'Korrigera dokumentdatum', description: 'Rätta skapande- eller ändringsdatum för korrekt arkivering.', icon: 'calendar' },
      { title: 'Förbered dokument', description: 'Säkerställ att filen har prydlig och korrekt metadata innan den delas.', icon: 'file-check' },
    ],
    faq: [
      { question: 'Vilka fält kan jag redigera?', answer: 'Titel, författare, ämne, nyckelord, skapare, producent, skapandedatum och ändringsdatum.' },
      { question: 'Kan jag rensa all metadata?', answer: 'Använd verktyget Ta bort metadata för att ta bort alla dokumentegenskaper på en gång.' },
      { question: 'Går datumen att ändra?', answer: 'Ja! Du kan ange egna skapande- och ändringsdatum med datumväljarna. Lämnar du ändringsdatumet tomt uppdateras det automatiskt till aktuell tidpunkt när du sparar.' },
    ],
  },

  'pdf-to-zip': {
    title: 'PDF till ZIP',
    metaDescription: 'Paketera flera PDF-filer i ett enda ZIP-arkiv. Komprimera och samla dina PDF-dokument.',
    keywords: ['pdf till zip', 'paketera pdf', 'zippa pdf-filer', 'arkivera pdf'],
    description: `
      <p>PDF till ZIP paketerar flera PDF-filer i ett enda ZIP-arkiv. Komprimera och samla dina PDF-dokument för enklare delning, lagring eller säkerhetskopiering.</p>
      <p>Verktyget skapar ett komprimerat arkiv med alla valda PDF-filer, vilket minskar den totala filstorleken och förenklar filhanteringen.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina filer förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF-filer', description: 'Dra och släpp flera PDF-filer eller klicka för att välja.' },
      { step: 2, title: 'Anpassa arkivet', description: 'Ange valfritt arkivnamn och önskad komprimeringsnivå.' },
      { step: 3, title: 'Skapa och ladda ner', description: 'Klicka på Skapa för att generera och ladda ner ZIP-arkivet.' },
    ],
    useCases: [
      { title: 'Fildelning', description: 'Samla flera PDF-filer i ett enda paket för smidigare delning.', icon: 'share-2' },
      { title: 'Säkerhetskopiering', description: 'Skapa komprimerade säkerhetskopior av samlingar med PDF-filer.', icon: 'archive' },
      { title: 'E-postbilagor', description: 'Skicka flera PDF-dokument som en enda samlad bilaga i e-post.', icon: 'mail' },
    ],
    faq: [
      { question: 'Hur mycket komprimeras filerna?', answer: 'ZIP-komprimering minskar normalt den totala filstorleken med 10–30 %.' },
      { question: 'Hur många filer får plats?', answer: 'Du kan inkludera upp till 100 PDF-filer i ett och samma arkiv.' },
      { question: 'Kan jag lösenordsskydda ZIP-filen?', answer: 'Lösenordsskyddade ZIP-arkiv stöds inte just nu.' },
    ],
  },

  'compare-pdfs': {
    title: 'Jämför PDF-filer',
    metaDescription: 'Jämför två PDF-dokument. Markera skillnader mellan olika versioner tydligt.',
    keywords: ['jämför pdf', 'pdf diff', 'dokumentjämförelse', 'versionsjämförelse pdf'],
    description: `
      <p>Jämför PDF-filer analyserar två PDF-dokument och lyfter fram skillnaderna mellan dem. Perfekt när du vill granska dokumentrevideringar, kontrollera ändringar i avtal eller verifiera redigeringar.</p>
      <p>Visa dokumenten sida vid sida eller överlagrade med tydligt markerade avvikelser. Verktyget identifierar textändringar, tillägg och borttagningar.</p>
      <p>All jämförelse sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp två PDF-filer', description: 'Ladda upp originaldokumentet och den ändrade PDF-filen.' },
      { step: 2, title: 'Jämför dokumenten', description: 'Granska markerade skillnader sida vid sida eller i överlagringsläge.' },
      { step: 3, title: 'Exportera resultatet', description: 'Ladda ner en jämförelserapport eller en annoterad PDF.' },
    ],
    useCases: [
      { title: 'Avtalsgranskning', description: 'Jämför olika versioner av avtal för att snabbt se varje ändring.', icon: 'file-text' },
      { title: 'Dokumentrevidering', description: 'Gå igenom redigeringar mellan två utkast eller utgåvor.', icon: 'git-compare' },
      { title: 'Kvalitetssäkring', description: 'Kontrollera att enbart avsedda ändringar har gjorts före publicering.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Vilka typer av skillnader upptäcks?', answer: 'Tillägg, borttagningar, ändringar i text samt formateringsskillnader.' },
      { question: 'Kan jag jämföra skannade dokument?', answer: 'Skannade dokument bör först köras genom OCR för att kunna textjämföras.' },
      { question: 'Finns det visuell jämförelse?', answer: 'Ja, i överlagringsläget ser du de visuella skillnaderna direkt mellan sidorna.' },
    ],
  },

  'posterize-pdf': {
    title: 'Skapa affisch av PDF',
    metaDescription: 'Dela stora PDF-sidor i utskriftsbara rutor. Skapa affischer från PDF-sidor för vanlig skrivare.',
    keywords: ['skapa affisch pdf', 'affischutskrift pdf', 'storformatsutskrift', 'pdf-affisch'],
    description: `
      <p>Skapa affisch av PDF delar upp stora PDF-sidor i mindre rutor som du kan skriva ut på vanligt papper och montera ihop till en stor affisch. Perfekt för kartor, ritningar, affischer och konstverk.</p>
      <p>Ställ in rutnätsstorlek och överlappning för smidig montering. Verktyget beräknar automatiskt rutornas mått utifrån din önskade slutstorlek.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din storformats-PDF eller klicka för att välja.' },
      { step: 2, title: 'Konfigurera rutor', description: 'Ange rutnätsstorlek, överlappning och pappersformat för utskriften.' },
      { step: 3, title: 'Skapa och ladda ner', description: 'Klicka på Skapa för att generera de utskriftsklara delarna.' },
    ],
    useCases: [
      { title: 'Affischutskrift', description: 'Skriv ut stora affischer på en vanlig A4-skrivare.', icon: 'maximize-2' },
      { title: 'Kartutskrift', description: 'Skriv ut detaljerade kartor i delar som enkelt sätts ihop.', icon: 'map' },
      { title: 'Stora utskrifter av konst', description: 'Skapa större utskrifter från PDF-illustrationer och grafik.', icon: 'image' },
    ],
    faq: [
      { question: 'Vilken överlappning rekommenderas?', answer: 'En överlappning på 10–20 mm rekommenderas för att delarna ska vara lätta att passa ihop och limma.' },
      { question: 'Kan jag lägga till skärmärken?', answer: 'Ja, skärmärken kan läggas till som hjälp vid beskärning och inpassning.' },
      { question: 'Vilka pappersformat stöds?', answer: 'A4, Letter, A3 och egna anpassade mått stöds.' },
    ],
  },

  // ==================== OPTIMERA OCH REPARERA ====================
  'fix-page-size': {
    title: 'Anpassa sidstorlek',
    metaDescription: 'Gör sidstorleken enhetlig i hela PDF-filen. Konvertera alla sidor till samma format.',
    keywords: ['anpassa sidstorlek', 'standardisera pdf', 'enhetliga sidor pdf', 'ändra sidstorlek pdf'],
    description: `
      <p>Anpassa sidstorlek ger alla sidor i din PDF samma enhetliga format. Förvandla dokument med blandade sidstorlekar till prydliga, enhetliga filer för både skärmvisning och utskrift.</p>
      <p>Välj bland standardformat (A4, Letter med flera) eller ange egna mått. Innehållet skalas eller centreras så att det passar det nya sidformatet.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Välj målstorlek', description: 'Välj ett standardformat eller skriv in egna mått.' },
      { step: 3, title: 'Verkställ och ladda ner', description: 'Klicka på Verkställ för att göra sidorna enhetliga och ladda ner filen.' },
    ],
    useCases: [
      { title: 'Utskriftsförberedelse', description: 'Ge alla sidor samma format för smidiga utskrifter utan skrivarfel.', icon: 'printer' },
      { title: 'Städa upp dokument', description: 'Rätta till dokument som innehåller sidor i olika storlekar.', icon: 'file-check' },
      { title: 'Proffsiga handlingar', description: 'Skapa enhetliga dokument inför utskick och arkivering.', icon: 'briefcase' },
    ],
    faq: [
      { question: 'Hur hanteras sidinnehållet?', answer: 'Innehållet skalas för att passa eller centreras på det nya sidformatet.' },
      { question: 'Kan jag behålla proportionerna?', answer: 'Ja, innehållet kan skalas proportionerligt så att inget förvrängs.' },
      { question: 'Vilka standardformat finns?', answer: 'A4, A3, Letter, Legal och andra vanliga pappersformat.' },
    ],
  },

  'linearize-pdf': {
    title: 'Linjärisera PDF',
    metaDescription: 'Optimera PDF för snabb webbvisning. Aktivera progressiv inläsning i webbläsare.',
    keywords: ['linjärisera pdf', 'snabb webbvisning', 'optimera pdf', 'progressiv pdf'],
    description: `
      <p>Linjärisera PDF optimerar dina dokument för snabb webbvisning. En linjäriserad PDF kan börja visas sida för sida innan hela filen har hunnit laddas ner, vilket ger en betydligt snabbare upplevelse.</p>
      <p>Optimeringen — även kallad "Fast Web View" — strukturerar om PDF-filen för stegvis inläsning direkt i webbläsare.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Linjärisera', description: 'Klicka på Linjärisera för att optimera filen för snabb webbvisning.' },
      { step: 3, title: 'Ladda ner', description: 'Ladda ner din webboptimerade PDF-fil.' },
    ],
    useCases: [
      { title: 'Webbpublicering', description: 'Optimera PDF-filer för snabb visning vid nedladdning från webbplatser.', icon: 'globe' },
      { title: 'E-postbilagor', description: 'Skapa PDF-dokument som öppnas snabbare hos mottagaren.', icon: 'mail' },
      { title: 'Onlinedokument', description: 'Ge en smidigare läsupplevelse för dokument som läses direkt i webbläsaren.', icon: 'cloud' },
    ],
    faq: [
      { question: 'Vad innebär linjärisering?', answer: 'Linjärisering strukturerar om data i PDF-filen så att första sidan kan laddas och visas direkt, innan hela filen har hämtats.' },
      { question: 'Minskar filstorleken?', answer: 'Linjärisering kan öka filstorleken marginellt på grund av den extra indexeringsstrukturen.' },
      { question: 'Fungerar filen i alla PDF-läsare?', answer: 'Ja, linjäriserade PDF-filer fungerar i alla vanliga PDF-läsare.' },
    ],
  },

  'page-dimensions': {
    title: 'Sidmått',
    metaDescription: 'Analysera sidstorlekar i PDF-dokument. Visa måtten för samtliga sidor i din fil.',
    keywords: ['pdf sidstorlek', 'sidmått pdf', 'mäta pdf-sidor', 'dokumentmått'],
    description: `
      <p>Sidmått analyserar och visar storleken för varje enskild sida i ditt PDF-dokument. Granska måtten i valfri enhet (tum, millimeter, centimeter eller punkter) och hitta snabbt sidor som avviker från standardformat.</p>
      <p>Praktiskt vid tryckförberedelse, dokumentanalys och kontroll av blandade sidstorlekar.</p>
      <p>All analys sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Granska sidmåtten', description: 'Se bredd, höjd och orientering för alla sidor i dokumentet.' },
      { step: 3, title: 'Exportera rapport', description: 'Exportera gärna sidmåtten som en JSON-fil vid behov.' },
    ],
    useCases: [
      { title: 'Utskriftsplanering', description: 'Kontrollera exakta sidstorlekar innan du skickar till tryck eller skrivare.', icon: 'printer' },
      { title: 'Dokumentanalys', description: 'Hitta sidor med ovanliga eller avvikande dimensioner.', icon: 'search' },
      { title: 'Kvalitetskontroll', description: 'Verifiera att sidmåtten uppfyller specifikationer och krav.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Vilka måttenheter finns?', answer: 'Tum, millimeter, centimeter och punkter (pt).' },
      { question: 'Visas även sidorienteringen?', answer: 'Ja, verktyget visar om respektive sida är stående eller liggande.' },
      { question: 'Kan jag rätta till avvikande sidstorlekar?', answer: 'Använd verktyget Anpassa sidstorlek för att göra alla sidor enhetliga.' },
    ],
  },

  'remove-restrictions': {
    title: 'Ta bort begränsningar',
    metaDescription: 'Ta bort behörighetsbegränsningar i PDF-filer. Lås upp utskrift, kopiering och redigering.',
    keywords: ['ta bort pdf-begränsningar', 'lås upp pdf', 'pdf-behörigheter', 'avlägsna pdf-skydd'],
    description: `
      <p>Ta bort begränsningar låser upp PDF-filer som har ägarbegränsningar för utskrift, textkopiering eller redigering. Verktyget tar bort behörighetslåset samtidigt som dokumentinnehållet bevaras helt oförändrat.</p>
      <p>Observera att verktyget inte kan ta bort användarlösenord som krävs för att öppna filen. För lösenordsskyddade dokument använder du Dekryptera PDF.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp begränsad PDF', description: 'Dra och släpp din PDF-fil med begränsningar, eller klicka för att välja.' },
      { step: 2, title: 'Ta bort begränsningar', description: 'Klicka på Ta bort för att låsa upp dokumentets behörigheter.' },
      { step: 3, title: 'Ladda ner', description: 'Ladda ner den upplåsta PDF-filen.' },
    ],
    useCases: [
      { title: 'Aktivera utskrift', description: 'Lås upp egna PDF-filer där utskrift har spärrats.', icon: 'printer' },
      { title: 'Aktivera kopiering', description: 'Gör det möjligt att markera och kopiera text ur dokumentet.', icon: 'copy' },
      { title: 'Aktivera redigering', description: 'Ta bort spärrar som hindrar redigering av dokumentet.', icon: 'edit' },
    ],
    faq: [
      { question: 'Är det tillåtet att ta bort begränsningar?', answer: 'Att ta bort begränsningar från dokument du själv äger eller har rätt att använda är i regel tillåtet.' },
      { question: 'Kan verktyget ta bort öppningslösenord?', answer: 'Nej, använd Dekryptera PDF för dokument som kräver lösenord för att öppnas.' },
      { question: 'Påverkas innehållet i filen?', answer: 'Nej, enbart begränsningarna tas bort — allt innehåll förblir oförändrat.' },
    ],
  },

  'repair-pdf': {
    title: 'Reparera PDF',
    metaDescription: 'Laga skadade PDF-filer. Återställ och reparera trasiga dokument.',
    keywords: ['reparera pdf', 'laga pdf', 'återställ pdf', 'skadad pdf'],
    description: `
      <p>Reparera PDF försöker laga skadade eller korrupta PDF-filer. Verktyget analyserar dokumentstrukturen och bygger om den för att rädda så mycket av innehållet som möjligt.</p>
      <p>Praktiskt när du behöver återställa filer som inte går att öppna, ger felmeddelanden eller har skadat innehåll.</p>
      <p>All reparation sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp skadad PDF', description: 'Dra och släpp din skadade PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Reparera dokumentet', description: 'Klicka på Reparera för att starta återställningen.' },
      { step: 3, title: 'Ladda ner', description: 'Ladda ner den reparerade PDF-filen när reparationen är klar.' },
    ],
    useCases: [
      { title: 'Rädda filer', description: 'Återställ PDF-dokument som inte längre går att öppna normalt.', icon: 'refresh-cw' },
      { title: 'Åtgärda fel', description: 'Reparera filer som visar felmeddelanden i PDF-läsare.', icon: 'wrench' },
      { title: 'Återställ innehåll', description: 'Rädda sidor och text ur delvis skadade filer.', icon: 'file-check' },
    ],
    faq: [
      { question: 'Kan alla PDF-filer repareras?', answer: 'Resultatet beror på vilken typ av skada filen har och hur omfattande den är.' },
      { question: 'Återställs allt innehåll?', answer: 'Verktyget räddar så mycket som möjligt, men svårt skadade filer kan ha viss dataförlust.' },
      { question: 'Bör jag spara originalfilen?', answer: 'Ja, spara alltid originalfilen som säkerhetskopia.' },
    ],
  },

  // ==================== SKYDDA PDF ====================
  'encrypt-pdf': {
    title: 'Kryptera PDF',
    metaDescription: 'Lösenordsskydda PDF-filer. Lägg till kryptering och ange dokumentbehörigheter.',
    keywords: ['kryptera pdf', 'lösenordsskydda pdf', 'skydda pdf', 'pdf-kryptering'],
    description: `
      <p>Kryptera PDF lägger till lösenordsskydd och kryptering på dina PDF-dokument. Ange användarlösenord för att förhindra obehörig öppning och ägarlösenord för att styra behörigheter som utskrift och kopiering.</p>
      <p>Välj mellan olika krypteringsnivåer (128-bitars eller 256-bitars AES) efter dina säkerhetskrav.</p>
      <p>All kryptering sker lokalt i din webbläsare, så både dina lösenord och dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Ange lösenord', description: 'Skriv in användarlösenord och/eller ägarlösenord samt ställ in behörigheter.' },
      { step: 3, title: 'Kryptera och ladda ner', description: 'Klicka på Kryptera för att skydda din PDF och ladda ner den.' },
    ],
    useCases: [
      { title: 'Konfidentiella dokument', description: 'Skydda känsliga företags- och affärsdokument med stark kryptering.', icon: 'lock' },
      { title: 'Personliga handlingar', description: 'Lösenordsskydda privata filer som deklarationer och intyg.', icon: 'shield' },
      { title: 'Kontrollerad delning', description: 'Begränsa vad mottagare får göra med delade dokument.', icon: 'key' },
    ],
    faq: [
      { question: 'Vad är skillnaden mellan användarlösenord och ägarlösenord?', answer: 'Användarlösenord krävs för att öppna dokumentet, medan ägarlösenord styr behörigheter som utskrift, kopiering och redigering.' },
      { question: 'Vilken kryptering används?', answer: 'Du kan välja mellan 128-bitars och 256-bitars AES-kryptering.' },
      { question: 'Kan jag ange behörigheter utan ett öppningslösenord?', answer: 'Ja, du kan ange enbart ett ägarlösenord för att begränsa behörigheter utan att låsa öppningen.' },
    ],
  },

  'sanitize-pdf': {
    title: 'Rensa PDF',
    metaDescription: 'Ta bort dold data ur PDF-filer. Rensa metadata, skript och känslig information.',
    keywords: ['rensa pdf', 'sanera pdf', 'ta bort dold data pdf', 'pdf-integritet'],
    description: `
      <p>Rensa PDF tar bort dold data och potentiellt känslig information ur dina dokument. Rensa bort metadata, inbäddade skript, bilagor, kommentarer och annat dolt innehåll.</p>
      <p>Oumbärligt när du förbereder dokument för offentlig publicering eller vill säkerställa hög integritet.</p>
      <p>All rensning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Välj vad som ska rensas', description: 'Markera vilka typer av dold data som ska tas bort.' },
      { step: 3, title: 'Rensa och ladda ner', description: 'Klicka på Rensa för att städa filen och ladda ner resultatet.' },
    ],
    useCases: [
      { title: 'Offentlig publicering', description: 'Förbered dokument inför publicering utan risk för läckta internuppgifter.', icon: 'globe' },
      { title: 'Integritetsskydd', description: 'Ta bort personuppgifter och dolda spår innan dokument delas.', icon: 'shield' },
      { title: 'Säkerhetsefterlevnad', description: 'Uppfyll säkerhetskrav och riktlinjer för säker dokumenthantering.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Vilken dold data tas bort?', answer: 'Metadata, skript, bilagor, kommentarer, formulärdata och dolda lager.' },
      { question: 'Påverkas synligt innehåll?', answer: 'Nej, enbart dold data tas bort — allt synligt innehåll lämnas orört.' },
      { question: 'Går rensningen att ångra?', answer: 'Nej, borttagen data kan inte återskapas. Behåll alltid en kopia av originalfilen.' },
    ],
  },

  'find-and-redact': {
    title: 'Sök och maskera',
    metaDescription: 'Sök efter och maskera text på alla sidor i en PDF. Maskera känsliga uppgifter som kontonummer och namn i ett svep.',
    keywords: ['maskera pdf', 'sök och maskera', 'gruppmaskering pdf', 'ta bort text pdf', 'dölj känsliga uppgifter'],
    description: `
      <p>Med Sök och maskera kan du söka efter bestämd text, sifferföljder eller mönster över alla sidor i din PDF och maskera samtliga träffar på en gång. Perfekt för att ta bort känsliga uppgifter som kontonummer, namn, adresser och sekretessbelagd information.</p>
      <p>Granska alla träffar innan maskeringen verkställs och välj exakt vilka förekomster som ska maskeras. Stöder skiftlägeskänslig sökning, matchning av hela ord samt reguljära uttryck (regex) för avancerad mönstermatchning.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Sök efter text', description: 'Ange text, nummer eller reguljärt uttryck (regex) som du vill hitta och maskera.' },
      { step: 3, title: 'Granska och välj', description: 'Förhandsgranska alla träffar och välj vilka förekomster som ska maskeras.' },
      { step: 4, title: 'Verkställ maskering', description: 'Anpassa maskeringens utseende och verkställ den på de valda träffarna.' },
    ],
    useCases: [
      { title: 'Dataskydd och regelefterlevnad', description: 'Maskera personuppgifter för att uppfylla krav enligt GDPR, HIPAA eller andra regelverk.', icon: 'shield' },
      { title: 'Juridiska handlingar', description: 'Ta bort sekretessbelagda uppgifter ur juridiska dokument före utlämnande.', icon: 'scale' },
      { title: 'Ekonomiska underlag', description: 'Maskera kontonummer, personnummer och ekonomiska uppgifter i utdrag och rapporter.', icon: 'credit-card' },
    ],
    faq: [
      { question: 'Är maskeringen permanent?', answer: 'Ja, maskeringen tar bort den underliggande texten permanent så att originalinnehållet inte går att återskapa. Spara alltid en säkerhetskopia av originalet.' },
      { question: 'Kan jag maskera bilder eller skannad text?', answer: 'Det här verktyget fungerar på textbaserade PDF-filer. För skannade dokument använder du manuell områdesmaskering i Maskera PDF.' },
      { question: 'Kan jag anpassa maskeringens utseende?', answer: 'Ja, du kan välja färg, lägga till ramar och valfritt visa ersättningstext som "[MASKERAD]".' },
      { question: 'Hur fungerar regex-sökning?', answer: 'Aktivera reguljära uttryck för att söka med mönster, till exempel \\d{4}-\\d{4}-\\d{4}-\\d{4} för att hitta kortnummer.' },
    ],
  },

  'redact-pdf': {
    title: 'Maskera PDF',
    metaDescription: 'Svärta, pixla eller gör känslig information suddig i PDF-filer. Oåterkallelig fysisk rastrering och djup metadatarensning för fullt integritetsskydd.',
    keywords: ['maskera pdf', 'svärta pdf', 'pixla pdf', 'oskärpa pdf', 'pdf-sekretess', 'ta bort känslig data'],
    description: `
      <p>Maskera PDF erbjuder en visuell, interaktiv redigerare för att permanent dölja och skydda känsliga uppgifter i dina PDF-dokument. Dra för att markera konfidentiella områden — till exempel namn, adresser, personnummer, signaturer, stämplar, belopp eller porträtt — och välj svärtning, vitmaskering, mosaik eller oskärpa.</p>
      <p>Till skillnad från vanliga PDF-redigerare som bara lägger en svart ruta ovanpå befintlig text utför det här verktyget <strong>oåterkallelig fysisk pixelrastrering</strong>. Underliggande textlager, vektorgrafik och OCR-strömmar förstörs helt och kan inte återskapas genom kopiering eller filinspektion.</p>
      <p>Dessutom utför verktyget en djup rensning av metadata som tar bort författaruppgifter, ändringshistorik och XMP-strömmar. All bearbetning körs helt lokalt i din webbläsare utan uppladdning till servrar.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF-dokument', description: 'Välj eller dra och släpp PDF-filen du vill maskera.' },
      { step: 2, title: 'Markera känsliga områden', description: 'Klicka och dra på valfri sida för att rita maskeringsrutor över konfidentiellt innehåll.' },
      { step: 3, title: 'Välj maskeringsstil', description: 'Välj svärtning, vitmaskering, mosaik (med justerbar pixelstorlek) eller oskärpa. Slå på förhandsvisning i realtid för att granska resultatet.' },
      { step: 4, title: 'Exportera skyddad PDF', description: 'Klicka på "Skapa skyddad PDF" för att utföra oåterkallelig utplattning, rensa metadata och ladda ner det säkrade dokumentet.' },
    ],
    useCases: [
      { title: 'Dataskydd och sekretess', description: 'Maskera personuppgifter (PII) på ett säkert sätt i enlighet med GDPR, HIPAA och CCPA.', icon: 'shield' },
      { title: 'Konfidentiella avtal och utlämnanden', description: 'Dölj affärshemligheter, förlikningsvillkor, signaturer och stämplar före extern delning eller offentliggörande.', icon: 'file-text' },
      { title: 'Ekonomi- och identitetsskydd', description: 'Dölj bankkontonummer, skatte-ID, kortuppgifter och ID-nummer i kontoutdrag och fakturor.', icon: 'lock' },
    ],
    faq: [
      { question: 'Kan någon återskapa maskerad information genom att kopiera text eller granska lager?', answer: 'Nej. De maskerade områdena bränns in fysiskt på pixelnivå. Underliggande text, vektorer och objekt tas bort helt ur filstrukturen och går inte att återställa.' },
      { question: 'Vad är skillnaden mellan svärtning, mosaik och oskärpa?', answer: 'Svärtning lägger en heltäckande svart ruta (standard för juridiska handlingar), vitmaskering ger en ren vit yta, mosaik skapar ett pixlat rutnät och oskärpa ger en mjuk, suddig effekt.' },
      { question: 'Laddas filerna upp till era servrar?', answer: 'Nej. All rendering, maskering, utplattning och PDF-generering sker direkt i webbläsarens minne. Dina dokument lämnar aldrig din enhet.' },
      { question: 'Vilken metadata tas bort?', answer: 'Titel, författare, ämne, nyckelord, skapare, producent, skapandedatum, ändringsdatum samt utökade XMP-metadataströmmar raderas helt.' },
    ],
  },

  'decrypt-pdf': {
    title: 'Dekryptera PDF',
    metaDescription: 'Ta bort lösenord från PDF-filer. Lås upp lösenordsskyddade dokument.',
    keywords: ['dekryptera pdf', 'ta bort pdf-lösenord', 'lås upp pdf', 'ta bort lösenordsskydd pdf'],
    description: `
      <p>Dekryptera PDF tar bort lösenordsskyddet från dina PDF-dokument. Ange det nuvarande lösenordet för att låsa upp filen och skapa en oskyddad kopia.</p>
      <p>Verktyget kräver att du känner till lösenordet och kan inte knäcka eller kringgå okända lösenord.</p>
      <p>All dekryptering sker lokalt i din webbläsare, så dina lösenord och dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp skyddad PDF', description: 'Dra och släpp din lösenordsskyddade PDF-fil.' },
      { step: 2, title: 'Ange lösenord', description: 'Skriv in dokumentets nuvarande lösenord.' },
      { step: 3, title: 'Dekryptera och ladda ner', description: 'Klicka på Dekryptera för att ta bort skyddet och ladda ner filen.' },
    ],
    useCases: [
      { title: 'Ta bort gamla lösenord', description: 'Lås upp dokument när lösenordsskyddet inte längre behövs.', icon: 'unlock' },
      { title: 'Förenkla åtkomst', description: 'Skapa oskyddade kopior som är enklare att dela och bearbeta.', icon: 'share-2' },
      { title: 'Arkivera dokument', description: 'Ta bort lösenord inför långsiktig arkivering.', icon: 'archive' },
    ],
    faq: [
      { question: 'Kan verktyget knäcka okända lösenord?', answer: 'Nej, du måste känna till det befintliga lösenordet för att kunna dekryptera filen.' },
      { question: 'Ändras originalfilen?', answer: 'Nej, en ny oskyddad kopia skapas medan originalfilen lämnas orörd.' },
      { question: 'Vad gör jag om jag har glömt lösenordet?', answer: 'Tyvärr går det inte att återställa bortglömda PDF-lösenord.' },
    ],
  },

  'flatten-pdf': {
    title: 'Platta ut PDF',
    metaDescription: 'Platta ut PDF-formulär och anteckningar. Gör interaktivt innehåll statiskt och skrivskyddat.',
    keywords: ['platta ut pdf', 'platta ut formulär', 'platta ut anteckningar', 'statisk pdf'],
    description: `
      <p>Platta ut PDF omvandlar interaktiva element som formulärfält och anteckningar till fast, statiskt innehåll. Den utplattade PDF-filen ser likadan ut men kan inte längre redigeras.</p>
      <p>Perfekt när du vill låsa ifyllda blanketter, göra kommentarer permanenta eller skapa icke-redigerbara slutversioner.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF med formulär eller anteckningar.' },
      { step: 2, title: 'Välj vad som ska plattas ut', description: 'Välj om du vill platta ut formulär, anteckningar eller båda delarna.' },
      { step: 3, title: 'Platta ut och ladda ner', description: 'Klicka på Platta ut för att skapa den statiska PDF-filen.' },
    ],
    useCases: [
      { title: 'Slutför formulär', description: 'Lås ifyllda formuläruppgifter så att de inte kan ändras i efterhand.', icon: 'lock' },
      { title: 'Bevara anteckningar', description: 'Gör granskningsanteckningar och markeringar permanenta i dokumentet.', icon: 'check-circle' },
      { title: 'Arkivera dokument', description: 'Skapa oföränderliga slutversioner inför arkivering.', icon: 'archive' },
    ],
    faq: [
      { question: 'Går utplattningen att ångra?', answer: 'Nej, utplattningen är permanent. Spara alltid en kopia av originalfilen.' },
      { question: 'Ändras dokumentets utseende?', answer: 'Nej, dokumentet ser likadant ut men är inte längre interaktivt.' },
      { question: 'Blir filstorleken mindre?', answer: 'Ibland, eftersom interaktiva fält och lager ersätts med enklare siddata.' },
    ],
  },

  'remove-metadata': {
    title: 'Ta bort metadata',
    metaDescription: 'Rensa all metadata ur PDF-filer. Ta bort författare, datum och dokumentegenskaper.',
    keywords: ['ta bort pdf-metadata', 'rensa metadata', 'pdf-integritet', 'anonymisera pdf'],
    description: `
      <p>Ta bort metadata rensar samtliga dokumentegenskaper och metadataposter ur dina PDF-filer. Ta bort författarnamn, skapandedatum, programinformation och andra identifierande uppgifter.</p>
      <p>Viktigt för integriteten när du delar dokument och vill undvika att dold metadata röjer känslig information.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Ta bort metadata', description: 'Klicka på Ta bort för att rensa all metadata ur dokumentet.' },
      { step: 3, title: 'Ladda ner', description: 'Ladda ner den rensade PDF-filen utan metadata.' },
    ],
    useCases: [
      { title: 'Integritetsskydd', description: 'Ta bort personliga uppgifter och datorinformation före delning.', icon: 'shield' },
      { title: 'Anonyma dokument', description: 'Skapa dokument helt utan författarangivelser.', icon: 'user-x' },
      { title: 'Ren distribution', description: 'Dela filer utan interna egenskapsposter och programspår.', icon: 'send' },
    ],
    faq: [
      { question: 'Vilken metadata tas bort?', answer: 'Författare, titel, ämne, nyckelord, datum samt information om skapare och producent.' },
      { question: 'Tas även XMP-metadata bort?', answer: 'Ja, både standardmetadata och XMP-metadata rensas bort.' },
      { question: 'Påverkas dokumentinnehållet?', answer: 'Nej, bara metadatan tas bort — allt innehåll på sidorna förblir oförändrat.' },
    ],
  },

  'change-permissions': {
    title: 'Ändra behörigheter',
    metaDescription: 'Ändra behörigheter i PDF-dokument. Styr åtkomst till utskrift, kopiering och redigering.',
    keywords: ['pdf-behörigheter', 'ändra pdf-åtkomst', 'begränsa pdf', 'pdf-säkerhet'],
    description: `
      <p>Med Ändra behörigheter anpassar du åtkomstreglerna för dina PDF-dokument. Aktivera eller spärra utskrift, textkopiering, redigering och anteckningar efter behov.</p>
      <p>Ange ett ägarlösenord för att tillämpa begränsningarna. Mottagarna kan läsa dokumentet men begränsas i vilka åtgärder som tillåts.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Ställ in behörigheter', description: 'Tillåt eller spärra utskrift, kopiering, redigering och anteckningar.' },
      { step: 3, title: 'Verkställ och ladda ner', description: 'Ange ett ägarlösenord och ladda ner den skyddade PDF-filen.' },
    ],
    useCases: [
      { title: 'Förhindra kopiering', description: 'Stäng av textkopiering för att skydda dokumentinnehållet.', icon: 'copy' },
      { title: 'Styr utskrifter', description: 'Begränsa eller tillåt utskrift av dokumentet.', icon: 'printer' },
      { title: 'Begränsa redigering', description: 'Förhindra oönskade ändringar i färdiga dokument.', icon: 'edit-3' },
    ],
    faq: [
      { question: 'Behövs ett lösenord?', answer: 'Ja, ett ägarlösenord krävs för att kunna låsa och tillämpa behörigheterna.' },
      { question: 'Kan behörigheterna tas bort igen?', answer: 'Ja, med ägarlösenordet eller via verktyget Ta bort begränsningar.' },
      { question: 'Följer alla PDF-läsare behörigheterna?', answer: 'De flesta PDF-läsare respekterar behörighetsflaggorna, men vissa enklare läsare kan bortse från dem.' },
    ],
  },

  'pdf-to-docx': {
    title: 'PDF till Word',
    metaDescription: 'Konvertera PDF till redigerbara Word-dokument (DOCX). Bevara formatering och layout.',
    keywords: ['pdf till word', 'konvertera pdf till docx', 'pdf till doc', 'redigerbar pdf'],
    description: `
      <p>PDF till Word konverterar dina PDF-dokument till redigerbara filer för Microsoft Word (DOCX). Verktyget bevarar ursprunglig layout, formatering, bilder och textflöde så långt som möjligt.</p>
      <p>Redigera innehållet från din PDF direkt i Word utan att skriva av texten. Perfekt för avtal, rapporter och CV:n.</p>
      <p>All konvertering sker lokalt i din webbläsare med WebAssembly, så dina dokument lämnar aldrig din enhet.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Konvertera', description: 'Vänta medan konverteringen slutförs.' },
      { step: 3, title: 'Ladda ner Word-dokument', description: 'Ladda ner din redigerbara DOCX-fil.' },
    ],
    useCases: [
      { title: 'Redigera avtal', description: 'Konvertera PDF-avtal till Word för revidering och uppdatering.', icon: 'file-text' },
      { title: 'Uppdatera CV', description: 'Gör om ett gammalt CV i PDF-format till Word för enkel redigering.', icon: 'user' },
      { title: 'Återanvänd text', description: 'Plocka ut innehåll ur PDF-rapporter till nya dokument.', icon: 'copy' },
    ],
    faq: [
      { question: 'Bevaras formateringen?', answer: 'Ja, verktyget strävar efter att bevara layout, teckensnitt och bilder så troget som möjligt.' },
      { question: 'Kan jag konvertera skannade PDF-filer?', answer: 'Skannade PDF-filer infogas som bilder i Word om du inte kör OCR först.' },
      { question: 'Fungerar filen i Microsoft Word?', answer: 'Ja, resultatet är en standardiserad .docx-fil som fungerar i både Microsoft Word och Google Docs.' },
    ],
  },

  'pdf-to-markdown': {
    title: 'PDF till Markdown',
    metaDescription: 'Konvertera PDF till Markdown-format. Extrahera text och bevara struktur som rubriker och listor.',
    keywords: ['pdf till markdown', 'konvertera pdf till md', 'extrahera text ur pdf', 'markdown-konverterare', 'pdf till text'],
    description: `
      <p>PDF till Markdown konverterar dina PDF-dokument till rena, välstrukturerade Markdown-filer. Verktyget extraherar textinnehållet och försöker bevara formatering som rubriker, listor och stycken.</p>
      <p>Perfekt när du vill föra över PDF-innehåll till dokumentation, anteckningsappar eller publiceringssystem med stöd för Markdown.</p>
      <p>All konvertering sker lokalt i din webbläsare, så dina dokument förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Anpassa inställningar', description: 'Ange sidintervall, välj om sidnummer ska tas med och justera radbrytningar.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Klicka på Konvertera för att skapa och ladda ner din Markdown-fil.' },
    ],
    useCases: [
      { title: 'Dokumentation', description: 'Konvertera handböcker och guider i PDF till Markdown för versionshanterad dokumentation.', icon: 'file-text' },
      { title: 'Anteckningar', description: 'Extrahera text ur artiklar och böcker till ditt eget anteckningssystem.', icon: 'edit-3' },
      { title: 'Innehållsmigrering', description: 'Flytta PDF-innehåll till CMS-plattformar som stöder Markdown.', icon: 'copy' },
    ],
    faq: [
      { question: 'Bevaras formateringen?', answer: 'Verktyget försöker känna igen rubriker utifrån textstorlek samt punkt- och numrerade listor. Mer avancerade layouter kan behöva finjusteras för hand.' },
      { question: 'Kan jag konvertera bara vissa sidor?', answer: 'Ja, du kan ange ett sidintervall som "1-3, 5, 7" för att bara konvertera utvalda sidor.' },
      { question: 'Fungerar det med skannade PDF-filer?', answer: 'Skannade PDF-filer innehåller bilder i stället för text. Kör först vårt OCR-verktyg för att läsa ut texten innan du konverterar till Markdown.' },
    ],
  },

  // ==================== NYA VERKTYG ====================
  'deskew-pdf': {
    title: 'Räta upp PDF',
    metaDescription: 'Räta upp skannade eller sneda PDF-sidor automatiskt. Korrigera snedställda dokument med noggrann vinkeldetektering.',
    keywords: ['räta upp pdf', 'sned pdf', 'korrigera sned skanning', 'automatisk rotation pdf', 'upprätning pdf'],
    description: `
      <p>Räta upp PDF upptäcker och korrigerar automatiskt sneda sidor i dina PDF-dokument med hjälp av projektionsprofilanalys. Ett ovärderligt verktyg för skannade handlingar som råkat matas in snett i skannern.</p>
      <p>Verktyget analyserar hur text och innehåll lutar i olika vinklar för att hitta den optimala korrigeringen och vrider sedan sidan rätt. Du kan finjustera känslighetströskeln (1–30) och DPI (72–300) för bästa resultat.</p>
      <p>All bearbetning sker lokalt i din webbläsare med WebAssembly, så dina dokument förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din skannade PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Justera inställningar', description: 'Anpassa känslighetströskel och DPI vid behov för mer exakt vinkeldetektering.' },
      { step: 3, title: 'Bearbeta och ladda ner', description: 'Klicka på Räta upp för att korrigera sidorna och ladda ner den upprätade PDF-filen.' },
    ],
    useCases: [
      { title: 'Skannade dokument', description: 'Räta upp sidor som matats in snett i dokumentmataren.', icon: 'scan' },
      { title: 'Mobilskanningar', description: 'Korrigera sneda mobilfoton av pappersdokument.', icon: 'smartphone' },
      { title: 'Arkivrestaurering', description: 'Räta upp äldre skannade arkivhandlingar för bättre läsbarhet.', icon: 'archive' },
    ],
    faq: [
      { question: 'Hur exakt är vinkeldetekteringen?', answer: 'Verktyget använder projektionsprofilanalys för att upptäcka lutningar på upp till ±10 grader med hög noggrannhet. Sidor med mindre än 0,3 graders lutning lämnas automatiskt orörda.' },
      { question: 'Påverkas textkvaliteten?', answer: 'Vid rotation i steg om 90 grader sker ingen kvalitetsförlust. För mindre vinklar avrundas korrigeringen till närmaste hel grad med bibehållen god skärpa.' },
      { question: 'Kan jag räta upp bara utvalda sidor?', answer: 'Verktyget analyserar alla sidor men korrigerar enbart de som har en upptäckt lutning över vald känslighetströskel. Raka sidor lämnas orörda.' },
      { question: 'Vad styr känslighetströskeln?', answer: 'Värdena 1–10 korrigerar bara tydlig lutning, 11–20 fångar måttlig snedhet och 21–30 upptäcker även mycket små vinkelfel. Standardvärdet 10 ger en bra balans.' },
      { question: 'Hur lång tid tar bearbetningen?', answer: 'Tiden beror på filstorlek och DPI. 150 DPI (standard) ger en bra balans mellan hastighet och precision, medan högre DPI är noggrannare men långsammare.' },
    ],
  },

  'pdf-booklet': {
    title: 'Skapa PDF-häfte',
    metaDescription: 'Skapa häfteslayouter ur PDF för utskrift. Ordna sidorna för klammerhäftning med flera rutnätsalternativ.',
    keywords: ['pdf-häfte', 'skapa häfte pdf', 'skriv ut häfte', 'klammerhäftning', 'utskjutning pdf'],
    description: `
      <p>Skapa PDF-häfte ordnar sidorna i din PDF för utskrift och vikning till färdiga häften. Perfekt för broschyrer, fanzines, programblad och klammerhäftade publikationer.</p>
      <p>Välj mellan olika rutnätslägen (1×2, 2×2, 2×4, 4×4), pappersformat och orientering. Verktyget sköter utskjutningen automatiskt så att sidorna hamnar i rätt ordning när arken viks.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Ladda upp PDF-dokumentet du vill göra om till ett häfte.' },
      { step: 2, title: 'Välj layout', description: 'Välj rutnätsläge, pappersformat, orientering och rotationsinställningar.' },
      { step: 3, title: 'Skapa och ladda ner', description: 'Generera häfteslayouten och ladda ner filen redo för utskrift.' },
    ],
    useCases: [
      { title: 'Broschyrer', description: 'Skapa vikklara broschyrer direkt från vanliga PDF-dokument.', icon: 'book-open' },
      { title: 'Egenutgivna häften', description: 'Producera fanzines och mindre trycksaker med korrekt utskjutning.', icon: 'book' },
      { title: 'Eventprogram', description: 'Ta fram snygga programhäften för konferenser och evenemang.', icon: 'calendar' },
    ],
    faq: [
      { question: 'Vad är klammerhäftning?', answer: 'Klammerhäftning (ryggklamring) innebär att vikta ark läggs i varandra och häftas ihop i ryggvecket.' },
      { question: 'Vilket rutnätsläge ska jag välja?', answer: '1×2 är standard för vanliga häften. Välj 2×2 eller större för att få in flera sidor per ark och spara papper.' },
      { question: 'Kan jag förhandsgranska layouten?', answer: 'Ja, verktyget visar en visuell förhandsvisning innan det färdiga häftet skapas.' },
    ],
  },

  'rasterize-pdf': {
    title: 'Rastrera PDF',
    metaDescription: 'Omvandla PDF-sidor till högupplösta bilder. Exportera som PNG, JPEG eller WebP med valfri DPI.',
    keywords: ['rastrera pdf', 'pdf till bild', 'pdf till png', 'pdf till jpeg', 'konvertera pdf-sidor'],
    description: `
      <p>Rastrera PDF omvandlar sidorna i din PDF till skarpa rasterbilder. Välj mellan PNG, JPEG och WebP med full kontroll över både upplösning (DPI) och bildkvalitet.</p>
      <p>Perfekt för miniatyrbilder, grafik för sociala medier eller bildarkivering av PDF-innehåll. Stöder valfria sidintervall och bearbetning av flera sidor samtidigt.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Dra och släpp din PDF-fil eller klicka för att välja.' },
      { step: 2, title: 'Anpassa utdata', description: 'Välj DPI, bildformat (PNG/JPEG/WebP), kvalitet och sidintervall.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Bearbeta sidorna och ladda ner bilderna en och en eller som ett ZIP-arkiv.' },
    ],
    useCases: [
      { title: 'Sociala medier', description: 'Omvandla presentationssidor i PDF till bilder klara för publicering.', icon: 'share-2' },
      { title: 'Miniatyrbilder', description: 'Skapa förhandsgranskningsbilder för dina PDF-dokument.', icon: 'image' },
      { title: 'Webbpublicering', description: 'Konvertera PDF-innehåll till webbvänliga bildformat.', icon: 'globe' },
    ],
    faq: [
      { question: 'Vilken DPI bör jag välja?', answer: '72 DPI för skärmvisning, 150 DPI för allmänt bruk och 300 DPI för utskriftskvalitet.' },
      { question: 'Vilket format är bäst?', answer: 'PNG ger bäst kvalitet och transparens, JPEG ger små filer och WebP är bäst för moderna webbplatser.' },
      { question: 'Kan jag konvertera bara vissa sidor?', answer: 'Ja, ange sidintervall som "1-5, 8, 10-15" för att enbart konvertera utvalda sidor.' },
    ],
  },

  'markdown-to-pdf': {
    title: 'Markdown till PDF',
    metaDescription: 'Konvertera Markdown-filer till snyggt formaterade PDF-dokument. Stöd för GitHub Flavored Markdown och syntaxmarkering.',
    keywords: ['markdown till pdf', 'md till pdf', 'konvertera markdown', 'gfm till pdf', 'markdown-konverterare'],
    description: `
      <p>Markdown till PDF förvandlar dina Markdown-filer till stilrena, utskriftsklara PDF-dokument. Stöder CommonMark och GitHub Flavored Markdown (GFM), inklusive tabeller, uppgiftslistor och kodblock.</p>
      <p>Välj mellan flera teman (ljust, mörkt och GitHub) och anpassa sidstorlek och marginaler. Kodblock får automatisk syntaxmarkering för bästa läsbarhet.</p>
      <p>All konvertering sker lokalt i din webbläsare, så ditt innehåll förblir privat.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp Markdown-fil', description: 'Ladda upp din .md- eller .markdown-fil.' },
      { step: 2, title: 'Välj tema', description: 'Välj ett visuellt tema och ställ in sidformat och marginaler.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Generera din formaterade PDF och ladda ner den.' },
    ],
    useCases: [
      { title: 'Dokumentation', description: 'Konvertera README-filer och dokumentation till delbara PDF-dokument.', icon: 'file-text' },
      { title: 'Exportera anteckningar', description: 'Exportera Markdown-anteckningar till PDF för utskrift eller delning.', icon: 'edit-3' },
      { title: 'Rapporter', description: 'Skapa snygga rapporter direkt från Markdown-text.', icon: 'bar-chart' },
    ],
    faq: [
      { question: 'Stöds GitHub Flavored Markdown?', answer: 'Ja, tabeller, uppgiftslistor, genomstrykning och andra GFM-funktioner stöds.' },
      { question: 'Kan jag anpassa utseendet?', answer: 'Välj bland färdiga teman eller lägg till egen CSS för full kontroll.' },
      { question: 'Syntaxmarkeras kodblock?', answer: 'Ja, kodblock får automatisk syntaxmarkering för vanliga programmeringsspråk.' },
    ],
  },

  'email-to-pdf': {
    title: 'E-post till PDF',
    metaDescription: 'Konvertera e-postfiler (.eml, .msg) till PDF-dokument. Bevara formatering, infogade bilder, klickbara länkar och inbäddade bilagor.',
    keywords: ['e-post till pdf', 'eml till pdf', 'msg till pdf', 'konvertera e-post', 'spara e-post som pdf', 'outlook till pdf'],
    description: `
      <p>E-post till PDF konverterar e-postfiler (formaten .eml och .msg) till prydligt formaterade PDF-dokument. Verktyget bevarar brevhuvud, brödtext, infogade bilder med CID-hantering och klickbara länkar, samt bäddar in eventuella bilagor direkt i PDF-filen.</p>
      <p>Anpassa utdatainställningarna med sidstorlek (A4, Letter, Legal), datumformat med tidszonsstöd samt val för om kopia/hemlig kopia (CC/BCC) och bilagsinformation ska tas med.</p>
      <p>All konvertering sker lokalt i din webbläsare, så din e-post förblir privat och säker.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp e-postfil', description: 'Ladda upp din .eml- eller .msg-fil.' },
      { step: 2, title: 'Anpassa inställningar', description: 'Ställ in sidstorlek, datumformat, tidszon och vilka fält som ska inkluderas.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Konvertera till PDF med inbäddade bilagor och ladda ner resultatet.' },
    ],
    useCases: [
      { title: 'Juridisk dokumentation', description: 'Arkivera viktiga mejl som PDF inklusive bilagor för juridiska underlag.', icon: 'scale' },
      { title: 'Företagsarkiv', description: 'Konvertera affärskorrespondens till PDF för långsiktig arkivering.', icon: 'briefcase' },
      { title: 'Bevissäkring', description: 'Spara e-postmeddelanden med infogade bilder och bilagor i ett fast PDF-format.', icon: 'shield' },
    ],
    faq: [
      { question: 'Vilka e-postformat stöds?', answer: 'Både .eml (RFC 822) och .msg (Microsoft Outlook) har fullt stöd.' },
      { question: 'Följer bilagor med?', answer: 'Ja! Bilagorna bäddas in direkt i PDF-filen och kan extraheras med en vanlig PDF-läsare.' },
      { question: 'Visas infogade bilder i mejlet?', answer: 'Ja, infogade bilder som refereras via CID (Content-ID) konverteras automatiskt till base64-data-URI:er och visas i PDF-filen.' },
      { question: 'Förblir länkar klickbara?', answer: 'Ja, både HTML-länkar (<a>-taggar) och webbadresser i vanlig text görs om till klickbara länkar i PDF-filen.' },
      { question: 'Bevaras mejlets formatering?', answer: 'Ja, HTML-mejl behåller sin formatering så troget som möjligt, inklusive stilar, bilder och länkar.' },
    ],
  },

  'cbz-to-pdf': {
    title: 'CBZ till PDF',
    metaDescription: 'Konvertera serietidningsarkiv (CBZ) till PDF. Bevara bildordning och kvalitet för digitala serier.',
    keywords: ['cbz till pdf', 'serietidning till pdf', 'konvertera cbz', 'cbz-konverterare'],
    description: `
      <p>CBZ till PDF konverterar serietidningsarkiv i CBZ-format till PDF-dokument. Verktyget packar upp alla bilder ur CBZ-arkivet och sammanställer dem till en PDF i korrekt läsordning.</p>
      <p>Välj mellan bildernas originalmått eller standardiserade sidstorlekar. Perfekt för att läsa digitala serier på enheter som stöder PDF men inte CBZ.</p>
      <p>All konvertering sker lokalt i din webbläsare, så dina serier förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp CBZ-fil', description: 'Ladda upp ditt .cbz-arkiv.' },
      { step: 2, title: 'Välj inställningar', description: 'Välj sidstorlek och bildkvalitet.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Konvertera till PDF och ladda ner din serietidning.' },
    ],
    useCases: [
      { title: 'Kompatibilitet med läsplattor', description: 'Konvertera CBZ till PDF för läsplattor som enbart stöder PDF.', icon: 'book' },
      { title: 'Seriearkiv', description: 'Skapa enhetliga PDF-arkiv av din digitala seriesamling.', icon: 'archive' },
      { title: 'Utskriftsförberedelse', description: 'Konvertera digitala serier till PDF för utskrift.', icon: 'printer' },
    ],
    faq: [
      { question: 'Vad är CBZ-formatet?', answer: 'CBZ är ett ZIP-arkiv som innehåller serietidningssidor som bildfiler och har filändelsen .cbz.' },
      { question: 'Bevaras bildkvaliteten?', answer: 'Ja, bilderna bäddas in i originalkvalitet i PDF-filen.' },
      { question: 'Stöds undermappar i arkivet?', answer: 'Ja, bilder från alla mappar i arkivet extraheras och sorteras automatiskt.' },
    ],
  },

  'pdf-to-pdfa': {
    title: 'PDF till PDF/A',
    metaDescription: 'Konvertera PDF till arkivformatet PDF/A. Säkerställ långsiktigt bevarande enligt ISO-standard.',
    keywords: ['pdf till pdf/a', 'pdf/a-konverterare', 'arkivera pdf', 'långtidsarkivering pdf'],
    description: `
      <p>PDF till PDF/A konverterar dina PDF-dokument till PDF/A — den internationella ISO-standarden för långsiktig dokumentarkivering. PDF/A säkerställer att dokumenten kan öppnas och återges korrekt även decennier framöver.</p>
      <p>Välj mellan PDF/A-1b (grundläggande överensstämmelse), PDF/A-2b (rekommenderas, stöder transparens) och PDF/A-3b (tillåter inbäddade filer). Verktyget bäddar in teckensnitt och plattar ut transparens vid behov.</p>
      <p>All konvertering sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Ladda upp PDF-filen du vill konvertera till PDF/A.' },
      { step: 2, title: 'Välj PDF/A-nivå', description: 'Välj överensstämmelsenivå: PDF/A-1b, PDF/A-2b eller PDF/A-3b.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Konvertera till PDF/A och ladda ner det arkivbeständiga dokumentet.' },
    ],
    useCases: [
      { title: 'Juridiska arkiv', description: 'Konvertera juridiska handlingar till PDF/A för säker långtidsförvaring.', icon: 'scale' },
      { title: 'Myndighetskrav', description: 'Uppfyll krav på arkivformat för offentlig sektor och myndigheter.', icon: 'building' },
      { title: 'Företagsarkiv', description: 'Bevara viktiga affärsdokument så att de förblir läsbara i framtiden.', icon: 'archive' },
    ],
    faq: [
      { question: 'Vilken PDF/A-nivå bör jag välja?', answer: 'PDF/A-2b rekommenderas i de flesta fall. Välj 1b för maximal bakåtkompatibilitet eller 3b om du behöver bädda in bilagor.' },
      { question: 'Vad skiljer PDF/A från vanlig PDF?', answer: 'PDF/A bäddar in alla teckensnitt, tar bort kryptering och säkerställer att dokumentet är helt fristående inför framtida visning.' },
      { question: 'Går PDF/A-filer att öppna som vanliga PDF-filer?', answer: 'Ja, PDF/A-filer är standardkompatibla PDF-dokument som kan öppnas i alla vanliga PDF-läsare.' },
    ],
  },

  'font-to-outline': {
    title: 'Teckensnitt till konturer',
    metaDescription: 'Ta bort teckensnittsberoenden i PDF-dokument genom att omvandla sidor till högupplösta bilder. Säkerställer identisk visning i alla system.',
    keywords: ['teckensnitt till konturer', 'ta bort teckensnitt pdf', 'platta ut teckensnitt', 'tryckfärdig pdf', 'font to outline'],
    description: `
      <p>Teckensnitt till konturer tar bort alla teckensnittsberoenden ur din PDF genom att omvandla varje sida till högupplöst rastrerat innehåll. På så sätt ser dokumentet exakt likadant ut på alla enheter, även om originalteckensnitten saknas.</p>
      <p>Verktyget renderar varje sida i vald upplösning (150–600 DPI) och rensar bort inbäddade teckensnitt utan att ändra utseendet. Du kan även välja att lägga till ett osynligt textlager för att bevara sökbarheten.</p>
      <p>Oumbärligt inför tryck, vid delning mellan olika plattformar och för att undvika licensfrågor kring teckensnitt. All bearbetning sker lokalt i din webbläsare.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Ladda upp PDF-filen vars teckensnittsberoenden du vill ta bort.' },
      { step: 2, title: 'Välj kvalitet', description: 'Välj DPI (300 rekommenderas för tryck, 150 för skärm) och aktivera valfritt sökbart textlager.' },
      { step: 3, title: 'Konvertera och ladda ner', description: 'Bearbeta filen och ladda ner den teckensnittsoberoende PDF-filen.' },
    ],
    useCases: [
      { title: 'Tryckförberedelse', description: 'Eliminera teckensnittsproblem hos tryckerier genom att ta bort alla teckensnittsberoenden.', icon: 'printer' },
      { title: 'Plattformsoberoende delning', description: 'Dela dokument som ser identiska ut på alla enheter oavsett vilka teckensnitt som är installerade.', icon: 'share-2' },
      { title: 'Teckensnittslicenser', description: 'Ta bort inbäddade teckensnitt för att undvika licensbegränsningar vid spridning.', icon: 'shield' },
    ],
    faq: [
      { question: 'Hur fungerar omvandlingen?', answer: 'Verktyget renderar varje sida i hög upplösning (vald DPI) och bygger en ny PDF av bilderna, vilket tar bort alla teckensnittsberoenden samtidigt som utseendet bevaras exakt.' },
      { question: 'Kan jag fortfarande markera text efter konverteringen?', answer: 'Som standard blir texten en del av bilden. Du kan dock aktivera "Bevara sökbar text" för att lägga till ett osynligt textlager som går att söka i och kopiera.' },
      { question: 'Vilken DPI bör jag välja?', answer: '300 DPI rekommenderas för tryckkvalitet, 150 DPI räcker för skärmvisning med mindre filstorlek och 600 DPI ger maximal detaljskärpa men större filer.' },
      { question: 'Ökar filstorleken?', answer: 'Filstorleken beror på vald DPI och innehåll. 150 DPI ger ofta mindre filer, 300 DPI kan öka storleken något och 600 DPI ger betydligt större filer. Komprimering tillämpas automatiskt.' },
      { question: 'Går åtgärden att ångra?', answer: 'Nej, teckensnittsdatan tas bort permanent. Spara en säkerhetskopia av originalet om du kan behöva redigerbar text med originalteckensnitt.' },
      { question: 'Vad händer med vektorgrafik?', answer: 'Vektorgrafik som former och linjer i originalfilen rastreras tillsammans med texten, med bibehållen skärpa vid vald DPI.' },
    ],
  },

  'extract-tables': {
    title: 'Extrahera tabeller ur PDF',
    metaDescription: 'Hitta och extrahera tabeller ur PDF-dokument. Exportera till JSON, Markdown eller CSV.',
    keywords: ['extrahera tabeller', 'pdf tabellextrahering', 'pdf till csv', 'pdf till excel', 'tabelligenkänning'],
    description: `
      <p>Extrahera tabeller ur PDF känner igen tabelldata i dina PDF-dokument och exporterar den i strukturerade format. Välj JSON för systemintegration, Markdown för dokumentation eller CSV för kalkylblad.</p>
      <p>Verktyget använder smarta analysalgoritmer för att identifiera tabellstrukturer även i omfattande dokument. Ange sidintervall och justera tröskelvärden för bästa resultat.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Ladda upp PDF-filen med tabellerna du vill extrahera.' },
      { step: 2, title: 'Ställ in identifiering', description: 'Ange sidintervall samt minsta antal kolumner och rader.' },
      { step: 3, title: 'Exportera och ladda ner', description: 'Välj utdataformat (JSON, Markdown eller CSV) och ladda ner resultatet.' },
    ],
    useCases: [
      { title: 'Dataanalys', description: 'Plocka ut tabelldata för vidare analys i kalkylblad eller databaser.', icon: 'bar-chart' },
      { title: 'Rapportbearbetning', description: 'Hämta tabeller ur PDF-rapporter för återanvändning och sammanställning.', icon: 'file-text' },
      { title: 'Dokumentation', description: 'Konvertera PDF-tabeller till Markdown för teknisk dokumentation.', icon: 'book' },
    ],
    faq: [
      { question: 'Klarar verktyget avancerade tabeller?', answer: 'Det fungerar bäst på tydliga rutnätstabeller. Mer komplexa tabeller med sammanfogade celler kan behöva viss efterjustering.' },
      { question: 'Vad gör jag om inga tabeller hittas?', answer: 'Prova att sänka tröskelvärdena för minsta antal kolumner/rader, eller kontrollera att PDF-filen innehåller textbaserade tabeller.' },
      { question: 'Kan jag extrahera från bara vissa sidor?', answer: 'Ja, ange ett sidintervall för att begränsa extraheringen till utvalda sidor.' },
    ],
  },

  'ocg-manager': {
    title: 'Lagerhanterare för PDF (OCG)',
    metaDescription: 'Hantera PDF-lager (Optional Content Groups). Visa, växla synlighet, lägg till, ta bort och byt namn på lager i dina PDF-dokument.',
    keywords: ['pdf-lager', 'ocg-hanterare', 'optional content groups', 'synlighet pdf-lager', 'hantera pdf-lager'],
    description: `
      <p>Lagerhanterare för PDF (OCG) låter dig visa och hantera Optional Content Groups (OCG) i dina PDF-dokument. OCG-lager används i tekniska ritningar, kartor och avancerade dokument för att ordna innehåll i lager som kan visas eller döljas.</p>
      <p>Granska alla lager i din PDF, växla deras synlighet, lägg till nya lager, ta bort oönskade eller byt namn på befintliga lager. Ett ovärderligt verktyg för arkitektritningar, CAD-exporter och tryckfärdiga flerlagersdokument.</p>
      <p>All bearbetning sker lokalt i din webbläsare, så dina dokument förblir privata och säkra.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp din PDF', description: 'Ladda upp en PDF-fil som innehåller lager (OCG) eller en fil du vill lägga till lager i.' },
      { step: 2, title: 'Visa lager', description: 'Verktyget listar automatiskt alla lager som finns i dokumentet tillsammans med deras synlighetsstatus.' },
      { step: 3, title: 'Hantera lager', description: 'Slå på eller av synlighet, byt namn på lager, lägg till nya eller ta bort lager du inte behöver.' },
      { step: 4, title: 'Spara och ladda ner', description: 'Ladda ner din uppdaterade PDF med de ändrade lagerinställningarna.' },
    ],
    useCases: [
      { title: 'Tekniska ritningar', description: 'Hantera lager i CAD-exporter för att visa eller dölja måttsättningar, kommentarer och vyer.', icon: 'ruler' },
      { title: 'Kartredigering', description: 'Slå på och av olika kartlager som höjdkurvor, vägar och etiketter inför anpassade kartutskrifter.', icon: 'map' },
      { title: 'Tryckförberedelse', description: 'Förbered flerlagers-PDF-filer för tryck genom att aktivera rätt lager för varje utgåva.', icon: 'printer' },
    ],
    faq: [
      { question: 'Vad är PDF-lager (OCG)?', answer: 'Optional Content Groups (OCG) är lager i en PDF som kan visas eller döljas separat, och används ofta i CAD-ritningar, kartor och flerspråkiga trycksaker.' },
      { question: 'Varför visas inga lager i min PDF?', answer: 'Alla PDF-filer har inte lager. Lager skapas normalt vid export från design- eller CAD-program.' },
      { question: 'Påverkar lagerändringar själva innehållet?', answer: 'Ändrad synlighet styr bara vad som visas eller skrivs ut — det underliggande innehållet ligger kvar i dokumentet.' },
    ],
  },

  'pdf-reader': {
    title: 'PDF-läsare',
    metaDescription: 'Kostnadsfri PDF-läsare online. Visa, bläddra, zooma, rotera och skriv ut PDF-dokument direkt i webbläsaren.',
    keywords: ['pdf-läsare', 'pdf-visare', 'visa pdf online', 'läs pdf', 'pdf i webbläsaren'],
    description: `
      <p>PDF-läsare är en komplett PDF-visare där du kan läsa och bläddra i PDF-dokument direkt i din webbläsare. Ingen installation krävs — öppna bara filen och börja läsa.</p>
      <p>Navigera mellan sidor, zooma in och ut, rotera vyn och växla till helskärmsläge för ostörd läsning. Du kan också skriva ut dokument eller ladda ner dem för läsning offline.</p>
      <p>All visning sker lokalt i din webbläsare. Dina dokument laddas aldrig upp till någon server, vilket garanterar full integritet.</p>
    `,
    howToUse: [
      { step: 1, title: 'Öppna din PDF', description: 'Klicka för att välja eller dra och släpp en PDF-fil för att öppna den i läsaren.' },
      { step: 2, title: 'Bläddra bland sidor', description: 'Använd sidkontrollerna för att gå till föregående eller nästa sida, eller hoppa direkt till ett visst sidnummer.' },
      { step: 3, title: 'Anpassa visningen', description: 'Zooma in eller ut, rotera vyn eller använd helskärmsläge för bekväm läsning.' },
      { step: 4, title: 'Skriv ut eller ladda ner', description: 'Skriv ut dokumentet eller ladda ner det när du vill ha det sparat lokalt.' },
    ],
    useCases: [
      { title: 'Dokumentgranskning', description: 'Öppna och granska PDF-dokument direkt utan att installera särskilda program.', icon: 'book-open' },
      { title: 'Mobil läsning', description: 'Läs PDF-dokument på valfri enhet med en modern webbläsare.', icon: 'smartphone' },
      { title: 'Snabb förhandsvisning', description: 'Förhandsgranska PDF-filer innan du väljer att skriva ut eller bearbeta dem.', icon: 'eye' },
    ],
    faq: [
      { question: 'Är mitt dokument säkert?', answer: 'Ja, dokumentet hanteras helt lokalt i din webbläsare och laddas aldrig upp till någon server.' },
      { question: 'Kan jag anteckna eller redigera PDF-filen här?', answer: 'Det här verktyget är avsett för läsning. För redigering och signering använder du Redigera PDF eller Signera PDF.' },
      { question: 'Fungerar läsaren på mobilen?', answer: 'Ja, PDF-läsaren fungerar på alla enheter med en modern webbläsare.' },
    ],
  },

  'digital-sign-pdf': {
    title: 'Digital signatur',
    metaDescription: 'Lägg till kryptografiska X.509-signaturer i PDF-dokument. Signera PDF-filer med PFX-, P12- eller PEM-certifikat för verifierbar äkthet.',
    keywords: ['digital signatur pdf', 'x509-certifikat', 'pfx signera pdf', 'p12 signera pdf', 'pem signera pdf', 'kryptografisk signatur'],
    description: `
      <p>Digital signatur låter dig lägga till kryptografiska X.509-signaturer i PDF-dokument. Till skillnad från enbart inritade namnteckningar ger digitala signaturer verifierbar äkthet och skydd mot efterhandsändringar.</p>
      <p>Ladda upp din certifikatfil (PFX, P12 eller PEM), ange lösenordet och signera PDF-filen. Du kan lägga till en synlig signatur med egen text, bild och placering, eller en osynlig signatur enbart för integritetskontroll.</p>
      <p>All signering sker lokalt i din webbläsare. Varken ditt certifikat eller dina dokument laddas upp till någon server.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF', description: 'Ladda upp PDF-dokumentet du vill signera digitalt.' },
      { step: 2, title: 'Läs in certifikat', description: 'Ladda upp din X.509-certifikatfil (.pfx, .p12 eller .pem) och ange lösenordet.' },
      { step: 3, title: 'Konfigurera signaturen', description: 'Ange valfritt skäl, plats och synlig signatur med egen text eller bild.' },
      { step: 4, title: 'Signera och ladda ner', description: 'Klicka på Signera PDF för att bädda in den digitala signaturen och ladda ner dokumentet.' },
    ],
    useCases: [
      { title: 'Juridiska dokument', description: 'Signera avtal, överenskommelser och officiella handlingar med kryptografiska digitala signaturer.', icon: 'scale' },
      { title: 'Företagsgodkännanden', description: 'Signera fakturor, inköpsorder och attesthandlingar digitalt med tydlig spårbarhet.', icon: 'briefcase' },
      { title: 'Dokumentintegritet', description: 'Säkerställ att dokument inte har ändrats i efterhand efter signering.', icon: 'shield-check' },
    ],
    faq: [
      { question: 'Vilka certifikatformat stöds?', answer: 'Certifikat i formaten PFX (.pfx), PKCS#12 (.p12) och PEM (.pem) stöds.' },
      { question: 'Är signaturen juridiskt giltig?', answer: 'Ja, digitala X.509-signaturer är juridiskt erkända i de flesta jurisdiktioner när de utfärdats med ett giltigt certifikat.' },
      { question: 'Kan jag lägga till en synlig signatur?', answer: 'Ja, du kan lägga till en synlig signatur med egen text, bild, placering och stil.' },
    ],
  },

  'validate-signature': {
    title: 'Verifiera signatur',
    metaDescription: 'Kontrollera digitala signaturer i PDF-dokument. Granska certifikatets giltighet, undertecknare och dokumentintegritet.',
    keywords: ['verifiera pdf-signatur', 'kontrollera digital signatur', 'granska pdf-certifikat', 'signaturverifiering'],
    description: `
      <p>Med Verifiera signatur kan du kontrollera digitala signaturer i PDF-dokument. Se direkt om signaturerna är giltiga, granska certifikatuppgifter och bekräfta att dokumentet är oförändrat.</p>
      <p>Ladda upp en signerad PDF för att se alla signaturer, deras giltighetsstatus, vem som undertecknat och om dokumentet har ändrats efter signeringen.</p>
      <p>All verifiering sker lokalt i din webbläsare. Dina dokument laddas aldrig upp till någon server.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp signerad PDF', description: 'Ladda upp ett PDF-dokument som innehåller digitala signaturer.' },
      { step: 2, title: 'Granska resultatet', description: 'Se samtliga signaturer i dokumentet med tydlig giltighetsstatus.' },
      { step: 3, title: 'Kontrollera detaljer', description: 'Visa certifikatinformation, undertecknare och tidsstämpel för signeringen.' },
      { step: 4, title: 'Exportera rapport', description: 'Ladda gärna ner en JSON-rapport med verifieringsresultatet vid behov.' },
    ],
    useCases: [
      { title: 'Dokumentverifiering', description: 'Bekräfta att signerade dokument är äkta och inte har manipulerats.', icon: 'shield-check' },
      { title: 'Regelefterlevnad och revision', description: 'Kontrollera signaturers giltighet vid granskning och revision.', icon: 'clipboard-check' },
      { title: 'Certifikatgranskning', description: 'Se certifikatdetaljer och utgångsdatum för signerade handlingar.', icon: 'award' },
    ],
    faq: [
      { question: 'Vad betyder det att en signatur är giltig?', answer: 'En giltig signatur innebär att dokumentet inte har ändrats efter signeringen och att certifikatkedjan är intakt.' },
      { question: 'Kan jag verifiera flera PDF-filer samtidigt?', answer: 'Ja, du kan ladda upp flera PDF-filer och verifiera alla signaturer i grupp.' },
      { question: 'Varför kan en signatur visas som ogiltig?', answer: 'En signatur kan vara ogiltig om dokumentet har ändrats efter signeringen, om certifikatet har gått ut eller om utfärdaren inte är betrodd.' },
    ],
  },

  'ai-pdf-reflower': {
    title: 'AI-flödesanpassning för PDF',
    metaDescription: 'Omsätt PDF-dokument till responsiva, mobilanpassade layouter. Stöd för export till Markdown och EPUB för bekväm läsning på små skärmar.',
    keywords: ['pdf flödesanpassning', 'responsiv pdf', 'pdf till markdown', 'epub-export', 'mobil pdf-läsare'],
    description: `
      <p>AI-flödesanpassning för PDF gör det enkelt att läsa PDF-dokument på mobilen. Vanliga PDF-filer har fast sidlayout, vilket ofta innebär ständigt zoomande och sidledsskrollande på telefoner och surfplattor.</p>
      <p>Verktyget analyserar textflöde, radavstånd och koordinater på PDF-sidorna och återskapar stycken och rubrikhierarkier. Tvåspaltiga eller flerspaltiga dokument slås intelligent ihop till ett enda sammanhängande läsflöde.</p>
      <p>Dessutom stöds återgivning av matematiska formler i LaTeX/MathJax samt flera lästeman (sepia, mörkt och ögonskonsamt grönt). Den flödesanpassade versionen kan exporteras som Markdown eller standard-EPUB med ett klick.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF-fil', description: 'Dra och släpp din PDF-fil eller klicka för att bläddra och välja den.' },
      { step: 2, title: 'Välj lästema', description: 'Anpassa textstorlek och färgtema direkt i 3D-mobilsimulatorn till höger.' },
      { step: 3, title: 'Exportera dokumentet', description: 'När du är nöjd använder du exportreglaget för att spara dokumentet som Markdown eller EPUB.' },
    ],
    useCases: [
      { title: 'Läs forskning i mobilen', description: 'Läs vetenskapliga artiklar och rapporter bekvämt på telefonen utan att zooma fram och tillbaka.', icon: 'smartphone' },
      { title: 'E-bokskonvertering', description: 'Omvandla texttunga PDF-filer till EPUB-böcker för Kindle och andra läsplattor.', icon: 'book' },
      { title: 'Anteckningsarkiv', description: 'Konvertera strukturerat PDF-innehåll direkt till rena Markdown-filer för din personliga kunskapsbas.', icon: 'file-text' },
    ],
    faq: [
      { question: 'Hanteras tvåspaltiga PDF-filer korrekt?', answer: 'Ja, verktyget analyserar textblockens vågräta position och ordnar vänster- och högerspalten i följd så att raderna inte blandas ihop.' },
      { question: 'Försvinner bilder och matematiska formler?', answer: 'Matematiska formler omvandlas till LaTeX/MathJax för tydlig skärmvisning, och bilder bevaras på rätt plats i textflödet.' },
      { question: 'Sker konverteringen i molnet?', answer: 'Nej, all layoutanalys och export sker helt lokalt i din webbläsare för att skydda dina dokument.' },
    ],
  },

  'citation-linker': {
    title: 'Länka referenser i PDF',
    metaDescription: 'Skanna och aktivera källhänvisningar i PDF-artiklar genom att omvandla dem till klickbara DOI-länkar eller sidhopp.',
    keywords: ['länka referenser pdf', 'pdf-hyperlänkar', 'doi-matchning', 'akademiska referenser', 'pdf-källhänvisningar'],
    description: `
      <p>Länka referenser i PDF är framtaget för forskare och studenter. I många vetenskapliga PDF-artiklar är källhänvisningar (t.ex. [1], [2]) bara vanlig text, vilket tvingar läsaren att skrolla fram och tillbaka till referenslistan längst bak.</p>
      <p>Verktyget läser PDF-texten lokalt, matchar källhänvisningar mot rätt post i referenslistan med mönsterigenkänning och lägger in klickbara länkar med DOI-uppslag eller direkta sidhopp.</p>
      <p>Dessutom genereras en interaktiv referenskarta som ger visuell överblick över dokumentets källnätverk.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp akademisk PDF', description: 'Ladda upp en PDF-artikel eller avhandling med referenslista.' },
      { step: 2, title: 'Granska källhänvisningar', description: 'Gå igenom de matchade referenserna i den interaktiva kartan och redigera eller lägg till DOI-länkar vid behov.' },
      { step: 3, title: 'Infoga länkar', description: 'Klicka på aktiveringsknappen för att lägga in hyperlänkarna i PDF-filen och ladda ner det uppdaterade dokumentet.' },
    ],
    useCases: [
      { title: 'Fördjupad litteraturläsning', description: 'Klicka direkt på källhänvisningar för att se referensdetaljer eller öppna externa DOI-sidor.', icon: 'link' },
      { title: 'Inför publicering', description: 'Säkerställ att din färdiga artikel har fungerande klickbara referenser före inskickning.', icon: 'award' },
      { title: 'Analys av referensnätverk', description: 'Utforska samband och struktur i källmaterialet via den interaktiva nätverkskartan.', icon: 'git-network' },
    ],
    faq: [
      { question: 'Vad händer om en referens saknar DOI?', answer: 'Om ingen DOI hittas faller verktyget tillbaka på en intern sidhoppslänk så att ett klick på hänvisningen hoppar direkt till rätt rad i referenslistan.' },
      { question: 'Vilka hänvisningsformat stöds?', answer: 'Vanliga numeriska hakparenteser (t.ex. [1], [1-3]) samt författare-år-hänvisningar (t.ex. Author et al., 202X) stöds.' },
      { question: 'Ändras dokumentets utseende?', answer: 'Nej, osynliga länkanteckningar läggs ovanpå texten medan originallayout, teckensnitt och stil bevaras oförändrade.' },
    ],
  },

  'vector-extractor': {
    title: 'Extrahera vektorer ur PDF',
    metaDescription: 'Konvertera PDF till noggrann SVG där du kan markera, färga om och exportera vektordiagram, logotyper och grafik.',
    keywords: ['extrahera vektorer ur pdf', 'pdf till svg', 'pdf vektordiagram', 'extrahera logotyp', 'vektorritningar'],
    description: `
      <p>Extrahera vektorer ur PDF frigör vektorbanor och grafik som finns inbäddade i PDF-filer. Plocka snabbt ut vektordiagram, illustrationer och logotyper för designarbete eller tryck.</p>
      <p>Under ytan används högprecisionsrendering till SVG för att bryta ner PDF-filens vektorbanor till rena, standardiserade SVG-element utan precisionsförlust.</p>
      <p>Gränssnittet lyfter fram element vid hovring med en 3D-lagervy och erbjuder en färgväljare så att designers kan finjustera och exportera enskilda vektornoder.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF-dokument', description: 'Ladda upp en PDF som innehåller vektorgrafik, diagram eller logotyper.' },
      { step: 2, title: 'Markera element', description: 'För muspekaren över vektorcanvasen för att markera element och klicka för att välja en nod.' },
      { step: 3, title: 'Anpassa och exportera', description: 'Justera banans egenskaper i panelen och ladda sedan ner som SVG eller kopiera SVG-koden.' },
    ],
    useCases: [
      { title: 'Hämta designelement', description: 'Extrahera snabbt företagslogotyper, ikoner och illustrationer ur grafiska profiler och broschyrer.', icon: 'bezier' },
      { title: 'Exportera vetenskapliga diagram', description: 'Plocka ut vektordiagram från forskningsrapporter för högupplöst tryck eller presentationer.', icon: 'presentation' },
      { title: 'Färga om vektorgrafik', description: 'Ändra linje- och fyllningsfärger på extraherade element innan du sparar dem till webbprojekt.', icon: 'crown' },
    ],
    faq: [
      { question: 'Varför kan jag inte markera vissa bilder?', answer: 'PDF-filer kan innehålla både rasterbilder (som foton och skannade sidor) och vektorgrafik (som former och kurvor). Endast vektorbanor kan delas upp i redigerbara SVG-banor.' },
      { question: 'Behåller den exporterade SVG-filen alla stilar?', answer: 'Ja, den exporterade SVG-filen behåller ursprungliga egenskaper som fyllning, linjefärg, opacitet, toningar och transformationer.' },
      { question: 'Kan stora filer gå långsamt?', answer: 'Verktyget använder WebAssembly-acceleration, men PDF-filer med mycket stora CAD-ritningar eller tusentals vektorbanor kan ta några sekunder att rendera.' },
    ],
  },

  'deep-sanitize': {
    title: 'Djuprensa metadata',
    metaDescription: 'Radera författarmetadata, ändringsloggar, dolda lager och övergivna objekt på djupet ur PDF-filer för högsta integritet.',
    keywords: ['djuprensa pdf', 'rensa metadata', 'anonymisera pdf', 'ta bort dold vattenstämpel', 'säker pdf'],
    description: `
      <p>Djuprensa metadata är ditt skydd mot metadataläckor och dold spårning. Att enbart lägga svarta rutor över synlig text i en PDF räcker inte för att skydda affärshemligheter.</p>
      <p>Verktyget genomsöker PDF-filens binärstruktur och raderar författaruppgifter, skapande programvara, redigeringsloggar (XMP-metadata), programspecifika PieceInfo-cacher och valfria innehållsgrupper (OCG) som ibland används för osynliga vattenstämplar.</p>
      <p>Dessutom skrivs korsreferenstabellerna (xref) om från grunden och alla inkrementella uppdateringsblock kasseras, så att borttagen eller tidigare ändrad historik inte går att återställa.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF', description: 'Välj den PDF-fil som innehåller känsliga spår eller ändringshistorik.' },
      { step: 2, title: 'Kör skanningen', description: 'Starta skannern för att granska filen efter dold metadata och dolda lager.' },
      { step: 3, title: 'Djuprensa', description: 'Klicka på Djuprensa för att radera spårningselementen och ladda ner den helt rensade PDF-filen.' },
    ],
    useCases: [
      { title: 'Avtalsdelning', description: 'Ta bort utkastshistorik, filvägar och tidigare revideringar innan affärsavtal delas med tredje part.', icon: 'file-signature' },
      { title: 'Anonym publicering', description: 'Radera osynliga anteckningar och spårningsvattenstämplar för trygg och anonym publicering.', icon: 'eye-off' },
      { title: 'Optimering av PDF', description: 'Ta bort övergivna objekt och överflödiga dataströmmar så att filen laddar snabbare på webben.', icon: 'zap' },
    ],
    faq: [
      { question: 'Hur skiljer sig detta från vanlig metadatarensning?', answer: 'Vanliga verktyg tömmer bara grundfält som titel och författare. Djuprensa metadata bygger om hela xref-tabellen och raderar PieceInfo, dolda vattenstämplar och inkrementell historik.' },
      { question: 'Påverkas dokumentets layout eller text?', answer: 'Nej, enbart dolda beskrivningsströmmar och strukturdata tas bort. Synlig layout, text och grafik förblir oförändrade.' },
      { question: 'Tar verktyget bort PDF-lösenord?', answer: 'Nej, om en PDF är krypterad måste du först låsa upp den innan du kör en djuprensning.' },
    ],
  },

  'booklet-folding-simulator': {
    title: '3D-simulator för häften och falsning',
    metaDescription: 'Skjut ut flersidiga PDF-dokument till vikbara tryckark med 3D-animering av falsning och förhandsvisning av klammerhäftning.',
    keywords: ['3d-utskjutning', 'falsningssimulator', 'klammerhäftning', 'boklayout', 'tryckkorrektur'],
    description: `
      <p>3D-simulator för häften och falsning är ett specialverktyg för grafiska formgivare och trycksaksproducenter. Traditionell bok- och häftesutskjutning kräver noggranna beräkningar av sidplacering och sidföljd — här visualiseras och automatiseras hela processen.</p>
      <p>Under ytan mappar vår utskjutningsalgoritm en vanlig PDF-sidföljd till färdiga tryckark (till exempel 4-sidig halvfals, 8-sidig klammerhäftning eller dragspelsfalsning) och placerar sidorna på fram- och baksidan av tryckarket.</p>
      <p>I webbläsaren animeras vikningen i både vågrät och lodrät led med mjuk 3D-fysik, så att du ser exakt hur sidorna hamnar i det färdigvikta häftet innan du skriver ut.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF-fil', description: 'Dra och släpp PDF-dokumentet som du vill förbereda för utskrift och vikning.' },
      { step: 2, title: 'Välj falsningslayout', description: 'Välj önskat utskjutningsschema (t.ex. 4-sidig falsning, 8-sidig klammerhäftning eller dragspelsfals).' },
      { step: 3, title: 'Interaktiv 3D-förhandsvisning', description: 'Dra i reglaget för att se arket vikas i 3D och kontrollera sidnumreringen i det vikta häftet.' },
      { step: 4, title: 'Skapa utskjuten PDF', description: 'Klicka på Generera för att ladda ner den färdiga tryckarksfilen, redo för dubbelsidig utskrift.' },
    ],
    useCases: [
      { title: 'Prototyper för broschyrer', description: 'Förhandsvisa vikningsordningen för foldrar och broschyrer så att inga sidor hamnar upp och ner efter tryck.', icon: 'book-open' },
      { title: 'Klammerhäftade tidskrifter', description: 'Skapa automatiskt utskjutna tryckark för flersidiga magasin och häften.', icon: 'layers' },
      { title: 'Visuellt stöd för tryckerier', description: 'Hjälp kunder att se hur sidorna fördelas och viks på de fysiska tryckarken.', icon: 'printer' },
    ],
    faq: [
      { question: 'Vad betyder "utskjutning"?', answer: 'Utskjutning är ett grundläggande steg i tryckförberedelse. Eftersom tryckpressar skriver ut på större ark ordnas sidorna om så att de hamnar i rätt läsordning efter vikning och bindning. Verktyget räknar ut det automatiskt.' },
      { question: 'Påverkar 3D-förhandsvisningen innehållet i min PDF?', answer: 'Nej, PDF-sidorna visas bara som texturer på 3D-arket. Den genererade PDF-filen ändrar enbart sidordning och placering med bibehållen text- och grafikkvalitet.' },
      { question: 'Vad händer om sidantalet inte är delbart med 4 eller 8?', answer: 'Verktyget lägger automatiskt till tomma sidor i slutet så att sidantalet stämmer med den valda falsningslayouten.' },
    ],
  },

  'pdf-to-slide': {
    title: 'PDF till bildspel',
    metaDescription: 'Analysera PDF-strukturer automatiskt, extrahera vektordiagram och återskapa dem som fullt redigerbara PPTX-presentationer.',
    keywords: ['pdf till ppt', 'skapa bildspel av pdf', 'extrahera diagram', 'akademisk presentation', 'pptx-generator'],
    description: `
      <p>PDF till bildspel blåser nytt liv i statiska PDF-dokument och omvandlar dem till moderna, redigerbara PowerPoint-presentationer (PPTX).</p>
      <p>Verktyget analyserar automatiskt rubriknivåer, stycken och teckenvikter för att bygga en logisk bildspelsstruktur. Det isolerar även vektordiagram och högupplösta tabeller så att de kan bäddas in som fristående redigerbara element.</p>
      <p>All PPTX-utdata byggs med standardiserade Office Open XML-element, vilket gör att texten förblir redigerbar och vektorer behåller sin skärpa. Gränssnittet visualiserar omvandlingen med mjuka kortövergångar.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp rapport eller artikel', description: 'Ladda upp ett PDF-dokument med tydliga avsnitt, rubriker och diagram.' },
      { step: 2, title: 'Granska bildstrukturen', description: 'Kontrollera det föreslagna bildspelet, justera rubriker eller ta bort kort som inte behövs.' },
      { step: 3, title: 'Bygg PPTX-presentation', description: 'Starta konverteringen för att få en standardkompatibel, redigerbar presentationsfil.' },
    ],
    useCases: [
      { title: 'Forskningspresentationer', description: 'Omvandla vetenskapliga PDF-artiklar och vektordiagram till färdiga bildspel inför föredrag.', icon: 'graduation-cap' },
      { title: 'Sammanfatta affärsrapporter', description: 'Koka ner omfattande årsredovisningar till tydliga punktlistor och utkast på några ögonblick.', icon: 'presentation' },
      { title: 'Snabba demopresentationer', description: 'Slipp klippa skärmdumpar för hand — få en ren och redigerbar grundlayout direkt.', icon: 'laptop' },
    ],
    faq: [
      { question: 'Går bilderna att redigera i Microsoft Office?', answer: 'Ja. Filerna byggs direkt enligt den officiella Office Open XML-standarden (OOXML), så texter, tabeller och platshållare är redigerbara i PowerPoint, Keynote och WPS.' },
      { question: 'Hur extraheras diagram?', answer: 'Motorn skannar vektorbanor och bildlager i PDF-filen, identifierar diagramområden och plockar ut dem som fristående SVG-element eller högupplösta bilder.' },
      { question: 'Fungerar verktyget på skannade dokument?', answer: 'För skannade PDF-filer som saknar textlager rekommenderar vi att du först kör vårt OCR-verktyg innan du konverterar till bildspel.' },
    ],
  },

  'form-logic-designer': {
    title: 'Formulärlogikdesigner',
    metaDescription: 'Bygg dynamisk formulärlogik på en visuell nodarbetsyta och bädda in interaktiv AcroJS-logik i PDF-formulär.',
    keywords: ['pdf formulärlogik', 'acrojs', 'nodflöde pdf', 'interaktiv pdf', 'fältberoenden pdf'],
    description: `
      <p>Formulärlogikdesigner gör det möjligt att skapa smarta, interaktiva PDF-formulär med dynamiska fältberoenden i stället för statiska blanketter.</p>
      <p>På vår visuella nodarbetsyta (byggd med React Flow) representeras varje formulärfält som en kopplingsbar nod. Dra kopplingar för att definiera regler — till exempel att en kryssruta aktiverar ett textfält och automatiskt räknar fram en totalsumma.</p>
      <p>När logiken är klar kompilerar AcroJS-motorn reglerna till standardiserad Acrobat JavaScript och lägger in den i <code>/AA</code>-ordlistorna (Additional Actions) i AcroForm-strukturen, så att logiken körs direkt i kompatibla PDF-läsare.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp interaktiv PDF', description: 'Välj en PDF-fil som redan innehåller formulärfält (AcroForm).' },
      { step: 2, title: 'Koppla logik på arbetsytan', description: 'Koppla samman fält som noder och länka händelser (ändring, fokusförlust) till åtgärder (visa, dölj, beräkna, inaktivera).' },
      { step: 3, title: 'Kompilera och ladda ner', description: 'Infoga den kompilerade JavaScript-logiken i PDF-strukturen och ladda ner ditt smarta formulär.' },
    ],
    useCases: [
      { title: 'Smarta försäljningsavtal', description: 'Visa eller dölj följdfält dynamiskt beroende på vilka villkor kunden väljer.', icon: 'file-signature' },
      { title: 'Automatiska utläggsblanketter', description: 'Summera utläggsrader och beräkna moms automatiskt utan manuell räkning.', icon: 'calculator' },
      { title: 'Interaktiva frågeformulär', description: 'Hoppa automatiskt över oväsentliga frågor baserat på tidigare svar för smidigare ifyllning.', icon: 'form-input' },
    ],
    faq: [
      { question: 'Behöver PDF-filen redan ha formulärfält?', answer: 'Ja. Det här verktyget knyter logiska regler till befintliga fält. Om din PDF saknar fält kan du först lägga till textfält och kryssrutor med Skapa formulär.' },
      { question: 'Fungerar logiken i alla PDF-läsare?', answer: 'Den fungerar i PDF-läsare som följer PDF-standarden från Adobe och stöder Acrobat JavaScript (t.ex. Adobe Acrobat Reader, Foxit Reader och stora webbläsare). Enklare mobilläsare kan ha begränsat stöd.' },
      { question: 'Påverkas pappersutskrifter?', answer: 'Inte alls. Skripten körs enbart på skärmen när formuläret fylls i. Vid utskrift skrivs fältens aktuella värden ut rent utan någon nodgrafik.' },
    ],
  },

  'eink-optimizer': {
    title: 'Optimera PDF för E-Ink',
    metaDescription: 'Optimera PDF-dokument för E-Ink-skärmar med bakgrundsblekning, Otsu-binarisering och förstärkt textsvärta.',
    keywords: ['e-ink optimering', 'binarisering pdf', 'fetare text pdf', 'läsplatta pdf', 'otsu tröskelvärde'],
    description: `
      <p>Optimera PDF för E-Ink är ett specialverktyg för dig som läser på läsplattor som Kindle, Onyx Boox, Kobo och andra enheter med E-Ink-skärm.</p>
      <p>Många skannade PDF-böcker har svag text, grådassig bakgrund, brus eller skuggor som blir svårlästa på en E-Ink-skärm. Verktyget analyserar gråskalehistogram och använder Otsu-binarisering för att skilja text från bakgrund och göra grå ytor helt vita.</p>
      <p>Dessutom använder det morfologisk utvidgning för att ge tunna, bleka bokstäver skarpare och fylligare svärta. Med kontrastreglaget kan du finjustera papperskontrasten direkt i realtid.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp skannad PDF', description: 'Ladda upp e-böcker eller skannade dokument med svag text eller grå bakgrund.' },
      { step: 2, title: 'Justera kontrastreglaget', description: 'Dra i reglaget för att balansera bakgrundsrensning och textförstärkning i realtid.' },
      { step: 3, title: 'Optimera och ladda ner', description: 'Bearbeta hela PDF-filen för att få ett högkontrastdokument skräddarsytt för E-Ink.' },
    ],
    useCases: [
      { title: 'Restaurera äldre skanningar', description: 'Förstärk svag och blekt text i skannade äldre böcker och handskrifter så att de blir lättlästa.', icon: 'scroll' },
      { title: 'Rensa prov och kompendier', description: 'Blek bort grå bakgrundsskuggor från fotokopierade eller fotograferade blad till skarp svart text på vitt papper.', icon: 'file-text' },
      { title: 'Anpassning för läsplattor', description: 'Omvandla färgade PDF-dokument till optimerad svartvit kontrast utan grumligt rastermönster på monokroma skärmar.', icon: 'tablet' },
    ],
    faq: [
      { question: 'Hur fungerar textförstärkningen?', answer: 'Inom bildbehandling kallas tekniken morfologisk dilation: en filtermatris breddar bokstavsstrecken med en pixel så att tunna linjer blir mörkare och tydligare.' },
      { question: 'Blir filstorleken större av optimeringen?', answer: 'Tvärtom. När komplexa färg- och gråskalesidor binariseras till rent svartvitt kan komprimering (som CCITT Group 4) ofta krympa PDF-filen rejält.' },
      { question: 'Fungerar det även med vanlig text-PDF?', answer: 'Ja. Vanliga vektorbaserade PDF-dokument rastreras i hög upplösning i bakgrunden, optimeras och byggs ihop på nytt för jämn och tydlig läskontrast.' },
    ],
  },

  'cert-cryptor': {
    title: 'Certifikatkryptering och signering',
    metaDescription: 'Skydda PDF-filer med asymmetrisk certifikatkryptering, kombinerat med 3D-lackstämpel och PKCS#7-signatur.',
    keywords: ['certifikatkryptering', 'lackstämpel signatur', 'digital signatur', 'asymmetrisk kryptering', 'pkcs7-signatur'],
    description: `
      <p>Certifikatkryptering och signering förenar stark kryptografisk säkerhet med en stilfull 3D-lackstämpel för viktiga företagsdokument, diplom och avtal.</p>
      <p>Tekniskt erbjuder verktyget asymmetrisk publik nyckelkryptering: importera mottagarens publika certifikat (.cer/.crt) för att låsa PDF-filen så att enbart innehavaren av den matchande privata nyckeln (.pfx) kan dekryptera den. Det skapar även en standardiserad PKCS#7-signatur som garanterar dokumentets integritet.</p>
      <p>Visuellt kan du dessutom sätta en realistisk 3D-lackstämpel i guld eller rött som präglas direkt på dokumentet med djupverkan och detaljerad sigilldesign.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF och certifikat', description: 'Lägg till din PDF och importera ditt signeringscertifikat (.pfx) eller mottagarens publika certifikat (.cer).' },
      { step: 2, title: 'Placera 3D-sigillet', description: 'Dra sigillet till önskad plats i förhandsvisningen och välj lackfärg (t.ex. guld eller karmosinröd).' },
      { step: 3, title: 'Prägla och signera', description: 'Klicka på verkställ för att prägla 3D-lackstämpeln och bädda in den digitala signaturen.' },
      { step: 4, title: 'Ladda ner säkrad PDF', description: 'Spara det färdiga dokumentet, nu både kryptografiskt skyddat och förseglat.' },
    ],
    useCases: [
      { title: 'Diplom och intyg', description: 'Förse digitala examensbevis och utmärkelser med ett stilfullt 3D-sigill uppbackat av en äkta digital signatur.', icon: 'award' },
      { title: 'Konfidentiella avtal', description: 'Lås känsliga kontrakt med mottagarens publika certifikat så att bara rätt person kan öppna filen.', icon: 'shield-alert' },
      { title: 'Officiella meddelanden', description: 'Signera offentliga uttalanden digitalt för att skydda mot förfalskning och obehöriga ändringar.', icon: 'stamp' },
    ],
    faq: [
      { question: 'Är lackstämpeln bara en bild eller en riktig signatur?', answer: 'Både och. Verktyget skapar både en realistisk 3D-lackstämpel (visuellt lager) och en äkta, manipuleringssäker kryptografisk PKCS#7-signatur inuti PDF-filen (datalager).' },
      { question: 'Vad innebär certifikatbaserad kryptering?', answer: 'Det är kryptering utan delat lösenord. Du krypterar filen med mottagarens publika nyckel, och mottagarens PDF-läsare använder sedan den egna privata nyckeln för att låsa upp dokumentet.' },
      { question: 'Kan jag anpassa sigillets utseende?', answer: 'Ja, du kan välja mellan flera sigilldesigner — som emblemet för PDFCraft eller ett klassiskt vapenmärke — och justera lackets radie och präglingsdjup i panelen.' },
    ],
  },

  'passport-id-composer': {
    title: 'Dubbelsidig ID-sammansättning',
    metaDescription: 'Placera fram- och baksida av ID-kort eller pass på en enda A4-sida med valfri skyddande vattenstämpel.',
    keywords: ['id-kort på a4', 'passkopia pdf', 'dubbelsidigt id-kort', 'skriva ut id-kort', 'skyddsvattenstämpel'],
    description: `
      <p>Dubbelsidig ID-sammansättning är ett smidigt vardagsverktyg för både arbete och privata ärenden.</p>
      <p>Vid bankärenden, anställningar och avtal behövs ofta en utskrift med både fram- och baksida av en ID-handling. Verktyget tar emot foton eller PDF-sidor av fram- och baksidan och placerar dem i exakt rätt skala på en enda A4-sida.</p>
      <p>Dessutom kan du lägga på en halvgenomskinlig skyddsvattenstämpel (t.ex. "ENDAST FÖR ANSTÄLLNINGSAVTAL") för att förhindra obehörig återanvändning av din ID-kopia.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp ID-filer', description: 'Ladda upp foton eller skanningar av fram- och baksidan av ditt ID-kort eller pass (upp till 2 filer).' },
      { step: 2, title: 'Ange skyddsvattenstämpel', description: 'Skriv en valfri vattenstämpeltext som begränsar obehörig användning av kopian.' },
      { step: 3, title: 'Sammanställ och ladda ner', description: 'Klicka på verkställ för att skapa en utskriftsklar A4-PDF på en enda sida.' },
    ],
    useCases: [
      { title: 'HR och nyanställning', description: 'Sammanställ snabbt kopior av ID-handlingar med tydlig ändamålsvattenstämpel.', icon: 'user' },
      { title: 'Myndighets- och bankärenden', description: 'Ta fram prydliga A4-utskrifter av ID-kort som uppfyller vanliga arkivkrav.', icon: 'landmark' },
      { title: 'Resekopior', description: 'Samla passuppslag och visumsidor på ett och samma A4-ark inför resan.', icon: 'plane' },
    ],
    faq: [
      { question: 'Skymmer vattenstämpeln viktiga uppgifter på ID-kortet?', answer: 'Nej, vattenstämpeln läggs med finjusterad opacitet (15 %) som motverkar missbruk utan att göra text eller foto svårläst.' },
      { question: 'Stämmer storleken på ID-kortet vid utskrift?', answer: 'Ja, ID-kortet skalas till standardmåttet 85,6 × 54 mm på A4-sidan.' },
      { question: 'Fungerar det även för körkort?', answer: 'Ja, verktyget fungerar för alla kortbaserade ID-handlingar.' },
    ],
  },

  'annotation-exporter': {
    title: 'Exportera anteckningar',
    metaDescription: 'Extrahera kommentarer, notiser, överstrykningar och understrykningar ur PDF och strukturera dem som Markdown- eller JSON-anteckningar efter dokumentets rubriker.',
    keywords: ['exportera anteckningar', 'extrahera överstrykningar pdf', 'pdf-kommentarer', 'markdown-anteckningar', 'studieanteckningar pdf'],
    description: `
      <p>Exportera anteckningar hjälper dig att få ut full nytta av alla markeringar och kommentarer du gör när du läser PDF-dokument.</p>
      <p>Vid litteraturgenomgångar och studier samlas snabbt mängder av överstrykningar och notiser. Verktyget läser PDF-filens interna <code>/Annots</code>-ordlista och hämtar ut alla överstrykningar, kommentarer, understrykningar och handritade pennmarkeringar.</p>
      <p>Anteckningarna grupperas automatiskt under motsvarande kapitelrubriker och exporteras som en strukturerad Markdown- eller JSON-anteckningsbok med tydliga sidhänvisningar.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp annoterad PDF', description: 'Ladda upp en PDF-artikel eller bok som innehåller dina understrykningar, överstrykningar eller kommentarer.' },
      { step: 2, title: 'Välj filter och format', description: 'Välj vilka anteckningstyper som ska tas med och välj Markdown eller JSON som utdataformat.' },
      { step: 3, title: 'Exportera anteckningar', description: 'Klicka på verkställ för att läsa ut kommentarerna och ladda ner din strukturerade sammanfattning.' },
    ],
    useCases: [
      { title: 'Vetenskaplig litteraturöversikt', description: 'Samla läsanteckningar från flera forskningsartiklar direkt i färdiga Markdown-mallar.', icon: 'graduation-cap' },
      { title: 'Studieanteckningar', description: 'Exportera viktiga citat och egna kommentarer ur kurslitteratur direkt till exempelvis Obsidian.', icon: 'book' },
      { title: 'Gemensam dokumentgranskning', description: 'Sammanställ granskningskommentarer från hela teamet till en tydlig åtgärdslista.', icon: 'users' },
    ],
    faq: [
      { question: 'Kan handritade pennmarkeringar från surfplatta extraheras?', answer: 'Ja. Så länge markeringarna är sparade som vanliga PDF-bläckanteckningar (Ink) kan verktyget identifiera och lista deras sidplaceringar.' },
      { question: 'Varför är vissa överstrukna citat tomma?', answer: 'Om PDF-filen är en skannad bild utan underliggande textlagring innehåller överstrykningen bara koordinater. Kör OCR på filen först och exportera sedan anteckningarna.' },
      { question: 'Innehåller Markdown-exporten sidhänvisningar?', answer: 'Ja, den exporterade filen listar exakta sidnummer och ursprungliga rubriker för enkel korsreferering.' },
    ],
  },

  'batch-watermark-remover': {
    title: 'Ta bort vattenstämplar i grupp',
    metaDescription: 'Rensa bort vattenstämpeltexter och XObject-bilder direkt ur PDF-filens innehållsström utan att förstöra layouten.',
    keywords: ['ta bort vattenstämpel', 'rensa vattenstämpel pdf', 'ta bort utkast-stämpel', 'grupprensning vattenstämpel'],
    description: `
      <p>Ta bort vattenstämplar i grupp är ett noggrant rensningsverktyg som avlägsnar vattenstämplar på strukturnivå.</p>
      <p>Enklare verktyg lägger ofta bara vita rutor över texten eller förstör sidlayouten. Det här verktyget använder i stället <strong>direkt rensning av innehållsströmmen</strong>.</p>
      <p>Det tolkar ritoperatorerna på varje sida, identifierar angivna vattenstämpeltexter (t.ex. "Konfidentiellt" eller "UTKAST") eller bakgrundsbildsobjekt och tar bort dem direkt ur strömmen — samtidigt som originallayout och vektorkvalitet bevaras.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp fil med vattenstämpel', description: 'Välj den PDF-fil som innehåller logotyp- eller textvattenstämplar.' },
      { step: 2, title: 'Ange vattenstämpel', description: 'Skriv in den exakta text som ska tas bort, eller aktivera rensning av halvgenomskinliga XObject-bilder.' },
      { step: 3, title: 'Kör rensningen', description: 'Klicka på verkställ för att rensa innehållsströmmen med bibehållen sidkvalitet.' },
    ],
    useCases: [
      { title: 'Arkivera företagsdokument', description: 'Ta bort inaktuella "Utkast"- eller "Konfidentiellt"-vattenstämplar när dokumentet ska publiceras.', icon: 'archive' },
      { title: 'Rensa störande bakgrunder', description: 'Ta bort tunga bakgrundsbilder som gör brödtexten svår att läsa.', icon: 'eye' },
      { title: 'Återanvänd dokumentmallar', description: 'Rensa bort äldre profilstämplar och sidfotsbilder innan nya mallar läggs på.', icon: 'copy' },
    ],
    faq: [
      { question: 'Kan borttagna vattenstämplar återskapas?', answer: 'Nej. Till skillnad från visuell övertäckning skrivs sidans binära innehållsström om så att vattenstämpeloperatorerna raderas helt.' },
      { question: 'Fungerar det med mer avancerade vattenstämplar?', answer: 'Så länge vattenstämpeln ligger som en egen textnod eller ett bild-XObject kan verktyget isolera och ta bort den.' },
      { question: 'Påverkas vanlig text på sidorna?', answer: 'Nej. Rensningsmotorn riktar sig enbart mot operatorer som matchar den angivna vattenstämpeln — vanlig brödtext lämnas orörd.' },
    ],
  },

  'smart-data-redactor': {
    title: 'Maskera känsliga uppgifter',
    metaDescription: 'Hitta telefonnummer, e-postadresser och ID-nummer automatiskt, lägg på täckande maskering och radera underliggande textströmmar.',
    keywords: ['automatisk maskering', 'maskera personuppgifter pdf', 'dölj e-post pdf', 'maskera telefonnummer', 'gdpr-verktyg pdf'],
    description: `
      <p>Maskera känsliga uppgifter är ett automatiserat verktyg som hjälper dig att uppfylla höga krav på dataskydd och sekretess.</p>
      <p>Att enbart dra svarta rutor över text i vanliga redigerare är osäkert eftersom den underliggande texten fortfarande går att markera och kopiera. Det här verktyget kombinerar <strong>automatisk mönsterigenkänning med fysisk rensning av innehållsströmmen</strong>.</p>
      <p>Det letar upp e-postadresser, telefonnummer, ID-nummer eller egna nyckelord, placerar en täckande svart maskering över ytan och skriver permanent över teckenströmmen med <code>[REDACTED]</code> så att inget går att kopiera fram.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF-fil', description: 'Välj det avtal eller underlag som innehåller känsliga person- eller kunduppgifter.' },
      { step: 2, title: 'Välj maskeringsregler', description: 'Kryssa i önskade datamönster (e-post, telefonnummer, ID) eller ange egna känsliga nyckelord.' },
      { step: 3, title: 'Maskera och ladda ner', description: 'Klicka på verkställ för att lägga på maskeringen och rensa de underliggande textströmmarna.' },
    ],
    useCases: [
      { title: 'Delning av affärsavtal', description: 'Dela avtal på ett säkert sätt genom att dölja lönenivåer, telefonnummer och e-postadresser.', icon: 'file-signature' },
      { title: 'Anonymisering av CV:n', description: 'Ta bort namn, kontaktuppgifter och adresser i rekryteringsunderlag för avidentifierad urvalsprocess.', icon: 'user-check' },
      { title: 'Spridning av ekonomirapporter', description: 'Dölj kontonummer och personnamn innan rapporter delas externt.', icon: 'pie-chart' },
    ],
    faq: [
      { question: 'Är de maskerade uppgifterna helt omöjliga att kopiera?', answer: 'Ja. Sidans textström skrivs om så att originaltecknen tas bort. Den som försöker kopiera ur ett maskerat fält får bara ut texten "[REDACTED]".' },
      { question: 'Fungerar verktyget på skannade bild-PDF-filer?', answer: 'Det här verktyget arbetar mot textströmmar. För skannade bildfiler kör du OCR först eller använder visuell områdesmaskering i Maskera PDF.' },
      { question: 'Sparas de röda siktesmarkeringarna från gränssnittet i filen?', answer: 'Nej, de visas bara i förhandsvisningen under analysen. Den färdiga PDF-filen får helt vanliga, rena svarta maskeringsrutor.' },
    ],
  },

  'bookmarks-auto-generator': {
    title: 'Generera bokmärken automatiskt',
    metaDescription: 'Analysera dokumentets rubrikhierarki och regex-mönster (t.ex. Kapitel) för att automatiskt skapa och bädda in /Outline-bokmärken.',
    keywords: ['generera bokmärken', 'pdf-disposition', 'skapa bokmärken pdf', 'automatisk innehållsstruktur', 'outline-träd pdf'],
    description: `
      <p>Generera bokmärken automatiskt skapar ordning och enkel navigering i långa, ostrukturerade PDF-dokument.</p>
      <p>Att bläddra i tjocka böcker och manualer utan bokmärken är tidsödande. Verktyget analyserar dokumentets typografiska hierarki (teckensnittsstorlek och stil) tillsammans med regex-regler (som "Kapitel 1" eller "Avsnitt 1.1") för att hitta rubriker automatiskt.</p>
      <p>Rubrikerna byggs sedan in direkt i PDF-filens <code>/Outline</code>-struktur, så att alla vanliga PDF-läsare visar en tydlig navigeringspanel i flera nivåer — med en interaktiv trädvy som förhandsvisning.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp ostrukturerad PDF', description: 'Ladda upp långa rapporter, akademiska uppsatser eller e-böcker som saknar bokmärkesmeny.' },
      { step: 2, title: 'Finjustera rubrikregler', description: 'Ställ in minsta teckenstorlek och matchningsmönster för dina rubriknivåer.' },
      { step: 3, title: 'Skapa och infoga', description: 'Klicka på verkställ för att bygga dispositionsträdet och skriva in bokmärkena i PDF-filen.' },
    ],
    useCases: [
      { title: 'Strukturera tekniska manualer', description: 'Skapa kapitelbokmärken i flera nivåer automatiskt och spara timmar av manuellt arbete.', icon: 'tool' },
      { title: 'Förbered avhandlingar', description: 'Infoga prydliga, nästlade bokmärken som uppfyller universitetens inlämningskrav.', icon: 'graduation-cap' },
      { title: 'Bättre navigering i e-böcker', description: 'Dela in textbaserade e-böcker i klickbara kapitel för surfplatta och läsplatta.', icon: 'tablet' },
    ],
    faq: [
      { question: 'Kan jag matcha egna kapitelformat?', answer: 'Ja. Du kan lägga till egna regex-mönster i sidopanelen (t.ex. `^Del\\s+\\w+` eller `^Part\\s+\\w+`) för att fånga dokumentets rubrikformat.' },
      { question: 'Påverkas hur sidorna ser ut?', answer: 'Nej. Verktyget lägger bara till en intern bokmärkesstruktur — sidornas text och layout lämnas helt orörda.' },
      { question: 'Hur många bokmärkesnivåer stöds?', answer: 'Verktyget stöder kapslade bokmärken i flera nivåer för kapitel, avsnitt och underavsnitt.' },
    ],
  },

  'batch-barcode-injector': {
    title: 'Infoga streckkoder i grupp',
    metaDescription: 'Skapa egna QR-koder eller Code128-streckkoder och placera dem exakt på flera PDF-sidor med stödlinjer.',
    keywords: ['qr-kod i pdf', 'streckkod i pdf', 'inventariemärkning pdf', 'placera qr-kod', 'stämpla streckkoder'],
    description: `
      <p>Infoga streckkoder i grupp knyter ihop digital spårning med fysiska dokument och utskrifter.</p>
      <p>Inom lager, logistik och avtalshantering behövs ofta streckkoder eller QR-koder på fakturor, följesedlar och utrustningskort. Med det här verktyget går märkningen snabbt och exakt.</p>
      <p>Generera lättlästa QR-koder eller Code128-streckkoder och placera dem med hjälp av exakta stödlinjer direkt på sidan. Koden bäddas in på valda sidor i ett enda svep.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp dokument', description: 'Dra och släpp en ensidig eller flersidig PDF, till exempel avtal eller följesedlar.' },
      { step: 2, title: 'Placera streckkoden', description: 'Välj kodtyp, skriv in kodvärdet och dra rutan till exakt rätt position på sidan.' },
      { step: 3, title: 'Infoga och ladda ner', description: 'Klicka på verkställ för att lägga in kodlagret på valda sidor och ladda ner resultatet.' },
    ],
    useCases: [
      { title: 'Spårbara avtal', description: 'Infoga en unik QR-kod med verifieringsuppgifter i sidhuvudet på avtal.', icon: 'file-check' },
      { title: 'Följesedlar och fraktsedlar', description: 'Placera Code128-streckkoder på fasta positioner för snabb avläsning med handskanner på lagret.', icon: 'truck' },
      { title: 'Inventarie- och servicekort', description: 'Lägg till QR-koder med serviceinformation direkt på utrustningsblad.', icon: 'archive' },
    ],
    faq: [
      { question: 'Är de genererade streckkoderna lätta att skanna?', answer: 'Ja. Verktyget bäddar in förlustfria, högupplösta PNG-bilder som förblir knivskarpa även vid små utskriftsmått.' },
      { question: 'Kan jag lägga in olika värden på varje sida?', answer: 'Just nu infogas samma kod på alla valda sidor. Import av unika värden per sida från Excel planeras i en kommande uppdatering.' },
      { question: 'Vad betyder enheten `pt` i koordinaterna?', answer: '`pt` (punkt) är standardmåttet i PDF (72 pt = 1 tum). En stående A4-sida har måtten 595 × 842 pt.' },
    ],
  },

  'signature-ink-optimizer': {
    title: 'Extrahera signatur och stämpel',
    metaDescription: 'Extrahera handskrivna signaturer och röda stämplar ur foton, ta bort pappersskuggor och exportera transparenta PNG-bilder.',
    keywords: ['extrahera signatur', 'transparent signatur', 'rensa stämpelfoto', 'skärpa handskriven signatur', 'png-stämpel'],
    description: `
      <p>Extrahera signatur och stämpel fungerar som en professionell bläckrensare för foton av namnteckningar och sigill.</p>
      <p>Signaturer och företagsstämplar som fotas med mobilen får ofta gulaktigt papper, ojämna skuggor och pappersstruktur. Klistrar man in fotot som det är ser dokumentet snabbt oproffsigt ut.</p>
      <p>Verktyget separerar alfakanalen utifrån ljusstyrka och färgrymd, bleker bort hela pappersbakgrunden och lyfter fram röd stämpelfärg och svart bläck. Resultatet blir en skarp, transparent PNG med äkta bläckstruktur.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp foto på signatur eller stämpel', description: 'Välj ett mobilfoto eller en skanning av din namnteckning eller stämpel.' },
      { step: 2, title: 'Justera rensningsreglagen', description: 'Finjustera kontrast och ljusstyrka för att ta bort bakgrundsbruset i realtid.' },
      { step: 3, title: 'Ladda ner ren signatur', description: 'Exportera som transparent PNG, redo att infogas i avtal och dokument.' },
    ],
    useCases: [
      { title: 'Snygg e-signatur', description: 'Gör om ett grådassigt mobilfoto av din namnteckning till ett rent, transparent signaturlager.', icon: 'file-signature' },
      { title: 'Digitala företagsstämplar', description: 'Rensa bort pappersfibrer och skuggor från fysiska stämpelavtryck till en skarp transparent PNG.', icon: 'stamp' },
      { title: 'Frilägg tuschteckningar', description: 'Isolera svarta pennstreck från skissblock för fortsatt färgläggning i ritprogram.', icon: 'edit' },
    ],
    faq: [
      { question: 'Hur skiljer sig den adaptiva alfasepareringen från vanlig bakgrundsborttagning?', answer: 'Vanlig färgnyckling ger ofta taggiga och pixliga kanter. Vår algoritm isolerar vit och gul pappersbakgrund samtidigt som bläckkanterna hålls mjuka och skarpa.' },
      { question: 'Vilka bildformat stöds?', answer: 'JPG, JPEG och PNG stöds. För bästa resultat bör du fotografera signaturen i jämnt och ljust ljus.' },
      { question: 'Förändras detaljer i handstilen?', answer: 'Nej. Filtreringen arbetar direkt på originalpixlarna och skärper kontrasten samtidigt som pennstreckens naturliga karaktär bevaras.' },
    ],
  },

  'dead-link-debugger': {
    title: 'Åtgärda trasiga länkar',
    metaDescription: 'Skanna alla URL-åtgärder och länkanteckningar i en PDF, kontrollera åtkomlighet och lägg in nya måladresser.',
    keywords: ['trasiga länkar pdf', 'redigera pdf-länkar', 'kontrollera länkar pdf', 'uppdatera url i pdf', 'omdirigera länk pdf'],
    description: `
      <p>Åtgärda trasiga länkar är ett strukturverktyg som hjälper dig att hålla alla hyperlänkar i publicerade PDF-dokument levande och korrekta.</p>
      <p>Brutna webbadresser (404/500) i manualer, rapporter och broschyrer ger ett slarvigt intryck. Med det här verktyget kan du granska och uppdatera dokumentets länkar på några sekunder.</p>
      <p>Det tolkar <code>/Link</code>-ordlistorna på varje sida, listar samtliga länkdestinationer och visar status i en överskådlig tabell. Skriv in den nya adressen så skriver verktyget in uppdateringen direkt i PDF-filens binärström.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp dokument', description: 'Ladda upp PDF-manualen, katalogen eller rapporten vars länkar du vill kontrollera.' },
      { step: 2, title: 'Skanna och uppdatera', description: 'Låt verktyget läsa ut alla URL-poster och ange nya adresser för länkar som behöver ändras.' },
      { step: 3, title: 'Spara uppdaterade länkar', description: 'Klicka på verkställ för att skriva om /URI-åtgärderna och ladda ner den korrigerade PDF-filen.' },
    ],
    useCases: [
      { title: 'Snabbkorrigera flygblad', description: 'Rätta felaktiga webbadresser i färdiga broschyrer utan att öppna originalfilen i designprogrammet.', icon: 'refresh-cw' },
      { title: 'Kontrollera referenslänkar', description: 'Verifiera referenslänkar i rapporter och uppdatera utgångna adresser.', icon: 'book' },
      { title: 'Domänbyte i företagsmaterial', description: 'Uppdatera gamla webbadresser i företags-PDF-filer när domännamnet byts.', icon: 'globe' },
    ],
    faq: [
      { question: 'Varför kan inte alla länkar kontrolleras automatiskt online?', answer: 'Webbläsare tillämpar strikta CORS-regler som blockerar direkta förfrågningar mot externa domäner. Verktyget listar därför alla länkar tydligt så att du snabbt kan granska och uppdatera dem.' },
      { question: 'Ändras den synliga länktexten på sidan?', answer: 'Nej. Verktyget ändrar bara den underliggande `/URI`-länkdestinationen — den synliga texten på sidan lämnas oförändrad.' },
      { question: 'Kan jag ändra interna sidbokmärken här?', answer: 'Det här verktyget hanterar externa `/URI`-hyperlänkar. För intern dokumentnavigering använder du Skapa interaktiv innehållsförteckning.' },
    ],
  },

  'interactive-toc-generator': {
    title: 'Skapa interaktiv innehållsförteckning',
    metaDescription: 'Skapa en stilren innehållsförteckning, infoga den i början av dokumentet och lägg in tvåvägslänkar tillbaka till registret.',
    keywords: ['skapa innehållsförteckning', 'interaktiv innehållsförteckning pdf', 'tvåvägslänkar pdf', 'pdf-register', 'goto-länkar pdf'],
    description: `
      <p>Skapa interaktiv innehållsförteckning ger långa PDF-dokument en smidig och modern navigeringsupplevelse.</p>
      <p>Att bläddra genom hundratals sidor för att hitta rätt kapitel är omständligt. Det här verktyget inför <strong>dubbelriktad innehållsförteckning</strong> i din PDF.</p>
      <p>Det läser av rubriker och skapar en stilren innehållsförteckning direkt efter omslaget. Utöver klickbara /GoTo-länkar för varje kapitel infogas en diskret "TOC ↩"-länk i hörnet på målsidorna så att läsaren kan hoppa fram och tillbaka direkt, precis som på webben.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF-dokument', description: 'Ladda upp en rapport, e-bok eller offert som behöver en interaktiv innehållsförteckning.' },
      { step: 2, title: 'Ange titel och placering', description: 'Anpassa huvudrubriken och välj på vilken sidplats innehållsförteckningen ska infogas.' },
      { step: 3, title: 'Skapa länkar och spara', description: 'Klicka på verkställ för att bygga sidan och bädda in tvåvägsnavigeringen.' },
    ],
    useCases: [
      { title: 'Årsredovisningar', description: 'Infoga en snygg innehållsförteckning efter omslaget så att läsare snabbt kan hoppa mellan avsnitt och tabeller.', icon: 'file-bar' },
      { title: 'Avhandlingar och uppsatser', description: 'Ta fram en tydlig innehållsförteckning anpassad för akademisk inlämning.', icon: 'bookmark' },
      { title: 'Drifthandböcker', description: 'Låt användare hoppa snabbt mellan felsökningskapitel och huvudregistret.', icon: 'check-circle' },
    ],
    faq: [
      { question: 'Hur fungerar tvåvägslänkarna?', answer: 'Verktyget skapar vanliga PDF-länkar från innehållsförteckningen till varje kapitel, samt en återhoppslänk tillbaka till innehållsförteckningen på målsidorna.' },
      { question: 'Blir befintliga sidnummer fel när innehållsförteckningen infogas?', answer: 'Nej. Verktyget räknar automatiskt med sidförskjutningen från den nya sidan så att alla destinationer stämmer.' },
      { question: 'Fungerar innehållsförteckningen vid vanlig utskrift?', answer: 'Ja. Den visar tydliga sidnummer på papper samtidigt som länkarna är klickbara på skärm.' },
    ],
  },

  'global-invoice-parser': {
    title: 'Översätt och omvandla fakturor',
    metaDescription: 'Läs ut belopp från utländska fakturor, räkna om valutakurser och stämpla in en tydlig valutaöversikt direkt på sidan.',
    keywords: ['översätt faktura', 'valutaomvandlare faktura', 'växelkurs pdf', 'lokal valuta faktura', 'internationell faktura'],
    description: `
      <p>Översätt och omvandla fakturor ger ekonomiavdelningar och internationella inköpare full koll på utländska underlag.</p>
      <p>Att hantera fakturor i olika valutor ($, €, ¥) innebär ofta tidsödande manuell omräkning. Det här verktyget möjliggör <strong>direkt etikettöversättning och valutaomräkning i realtid</strong>.</p>
      <p>Det skannar fakturan efter totalsummor, räknar om beloppen utifrån aktuella växelkurser och stämplar in en snygg, halvgenomskinlig växelkursruta i sidmarginalen — färdig för bokföring och attest.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp faktura-PDF', description: 'Ladda upp en faktura i utländsk valuta (t.ex. USD, EUR eller JPY).' },
      { step: 2, title: 'Välj lokal valuta', description: 'Välj önskad målvaluta (t.ex. SEK eller EUR) och använd antingen aktuell kurs eller en egen växelkurs.' },
      { step: 3, title: 'Infoga omräkningsruta', description: 'Klicka på verkställ för att stämpla in växelkursöversikten direkt på fakturan inför bokföringen.' },
    ],
    useCases: [
      { title: 'Utländska reseräkningar', description: 'Omvandla resekvitton och utlandsfakturor till lokal valuta med tydlig kursangivelse för redovisningen.', icon: 'plane' },
      { title: 'Kontroll av utlandsinköp', description: 'Översätt fakturarader och se snabbt den verkliga kostnaden i lokal valuta.', icon: 'credit-card' },
      { title: 'Internationell bokföring', description: 'Stämpla enhetliga valutaomräkningar på utländska fakturor för smidigare revision och bokslut.', icon: 'folder-open' },
    ],
    faq: [
      { question: 'Hur hittar verktyget fakturabeloppet?', answer: 'Det skannar textströmmen efter valutasymboler och analyserar nyckelord som "Total" och "Due" för att identifiera slutsumman.' },
      { question: 'Hämtas växelkurserna i realtid?', answer: 'Ja. Som standard hämtas aktuella referenskurser automatiskt, men du kan också skriva in en egen växelkurs för intern redovisning.' },
      { question: 'Riskerar omräkningsrutan att täcka viktig fakturatext?', answer: 'Motorn letar efter ledigt utrymme i sidmarginalen, och rutan är dessutom halvgenomskinlig så att den smälter in snyggt i layouten.' },
    ],
  },

  'pdf-deskew-aligner': {
    title: 'Automatisk upprätning av skanningar',
    metaDescription: 'Upptäck och korrigera sneda sidor och vinkelfel i mobilfotade eller skannade PDF-filer på ett ögonblick.',
    keywords: ['räta upp pdf', 'rikta skannade sidor', 'automatisk upprätning pdf', 'räta ut skanning', 'dokumentuppriktning'],
    description: `
      <p>Automatisk upprätning av skanningar är ett oumbärligt verktyg för att rätta till sneda skanningar och snabba mobilfoton av dokument.</p>
      <p>Handlingar som skannats på flatbäddsskanner eller fotats med telefon lutar ofta några grader. Sneda sidor ser oproffsiga ut, är jobbigare att läsa och kan få avklippta marginaler vid utskrift.</p>
      <p>Verktyget använder <strong>Radon-transform och Hough-linjedetektering</strong> för att analysera textrader på under 20 ms. Det mäter lutningen med 0,01 graders precision och roterar sidan på pixelnivå så att kvitton, avtal och boksidor blir spikraka.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp sned PDF', description: 'Ladda upp en PDF som innehåller snett skannade eller lutande sidor.' },
      { step: 2, title: 'Analysera och finjustera', description: 'Motorn känner automatiskt av lutningsvinkeln och visar stödlinjer. Finjustera vinkeln manuellt vid behov.' },
      { step: 3, title: 'Räta upp och ladda ner', description: 'Klicka på verkställ för att räta upp sidorna och ladda ner din upprätade PDF.' },
    ],
    useCases: [
      { title: 'Arkivering av kvitton och avtal', description: 'Räta upp handhållna mobilfoton av avtal och kvitton innan de sparas i dokumentarkivet.', icon: 'file-text' },
      { title: 'Digitalisering av böcker', description: 'Städa upp bokskanningar där textraderna sluttar mot marginalen.', icon: 'book' },
      { title: 'Rättning av inlämningsuppgifter', description: 'Räta upp elevfoton av handskrivna uppgifter för behagligare läsning och bedömning.', icon: 'edit-3' },
    ],
    faq: [
      { question: 'Hur upptäcks sidans lutning?', answer: 'Verktyget kör snabba Hough-linjeprojektioner på textrader. Eftersom tryckt text har tydliga vågräta rader hittar algoritmen den vinkel som ger maximal linjejustering.' },
      { question: 'Klipps sidkanterna av vid upprätningen?', answer: 'Nej. Motorn beräknar den roterade ytans mått och lägger till automatisk utfyllnad så att inget textinnehåll i marginalerna kapas.' },
      { question: 'Fungerar det på dokument med många diagram?', answer: 'Ja, så länge det finns rader, linjer eller textstycken på sidan kan algoritmen fastställa rätt läsvinkel.' },
    ],
  },

  'pdf-two-column-reflower': {
    title: 'Flödesanpassa tvåspaltig PDF',
    metaDescription: 'Analysera tvåspaltiga forskningsartiklar (t.ex. IEEE/ACM) och gör om dem till responsiva enspaltiga PDF-dokument för mobil och läsplatta.',
    keywords: ['tvåspaltig pdf till enspaltig', 'flödesanpassa forskningsartikel', 'läs artiklar i mobilen', 'pdf reflow', 'mobilvänlig pdf'],
    description: `
      <p>Flödesanpassa tvåspaltig PDF löser ett av de största irritationsmomenten vid digital forskning: att läsa tvåspaltiga artiklar på små skärmar.</p>
      <p>Tvåspaltiga layouter (vanliga i IEEE, ACM, Nature och många fackrapporter) är gjorda för A4-papper. På mobil eller Kindle kräver de ständigt zoomande, sidledspanorering och skrollande upp och ner, vilket bryter läsrytmen.</p>
      <p>Verktyget använder <strong>smart styckesomflöde och spaltavskiljning</strong>. Det analyserar teckenkoordinaterna för att hitta spaltmellanrummet, delar upp layouten och fogar samman spalterna lodrätt i rätt läsordning — vänsterspalten först, sedan högerspalten — med figurer, formler och rubriker snyggt placerade i ett enda flöde.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp tvåspaltig PDF', description: 'Välj en tvåspaltig forskningsartikel (t.ex. IEEE eller ACM) eller flerspaltig rapport.' },
      { step: 2, title: 'Kontrollera spaltdelaren', description: 'Granska den röda lodräta delningslinjen och justera marginalerna vid behov så att inga element klipps.' },
      { step: 3, title: 'Flödesanpassa och spara', description: 'Klicka på verkställ för att bygga den enspaltiga layouten och ladda ner filen direkt.' },
    ],
    useCases: [
      { title: 'Läsning på läsplatta', description: 'Gör om täta tvåspaltiga artiklar till bekväma enspaltiga dokument för Kindle och Onyx.', icon: 'tablet' },
      { title: 'Läsning i mobilen på språng', description: 'Läs forskningslitteratur bekvämt med en hand och lodrät skrollning på pendeln.', icon: 'smartphone' },
      { title: 'Modernisera äldre tidskrifter', description: 'Omvandla smalspaltiga arkivartiklar till lättlästa enspaltiga skärmdokument.', icon: 'book-open' },
    ],
    faq: [
      { question: 'Hur hanteras breda tabeller, diagram och formler?', answer: 'Motorn använder breddelementdetektering: formler och figurer som sträcker sig över båda spalterna behålls i full bredd utan att klippas.' },
      { question: 'Försämras textskärpan?', answer: 'Inte alls. Verktyget skriver om textobjektens transformationsmatriser i stället för att rastrera sidorna, så texten förblir helt vektorbaserad och markerbar.' },
      { question: 'Fungerar det på skannade bilddokument?', answer: 'För bildbaserade PDF-filer rekommenderar vi att du först kör vårt OCR-verktyg innan du flödesanpassar dokumentet.' },
    ],
  },

  'pdf-page-resizer-uniform': {
    title: 'Enhetlig sidstorlek i PDF',
    metaDescription: 'Skala och normalisera blandade A4-, A3- och Letter-sidor i en PDF till en enhetlig målstorlek med proportionell centrering och marginaler.',
    keywords: ['enhetlig sidstorlek pdf', 'ändra storlek pdf-sidor', 'normalisera pdf', 'mediabox normalisering', 'skala pdf-sidor'],
    description: `
      <p>Enhetlig sidstorlek i PDF städar upp dokument med spretiga, blandade sidformat till en stilren och enhetlig helhet.</p>
      <p>När fakturor, avtal och breda tabeller slås ihop hamnar ofta A3-uppslag, vanliga A4-sidor och Letter-ark i samma fil. Det är störande vid bläddring på skärm och orsakar ofta pappersformatsfel i kontorsskrivaren.</p>
      <p>Verktyget skriver om <code>/MediaBox</code> och <code>/CropBox</code> för varje sida, skalar ursprungssidorna proportionerligt till valt målformat (t.ex. A4) och ger konsekventa marginaler genom hela dokumentet.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp PDF med blandade format', description: 'Ladda upp ett PDF-dokument som innehåller sidor i olika storlekar.' },
      { step: 2, title: 'Välj målformat', description: 'Välj önskad enhetlig storlek (t.ex. A4, Letter eller A3) och skalningsläge.' },
      { step: 3, title: 'Anpassa och ladda ner', description: 'Klicka på verkställ för att standardisera alla sidor och ladda ner din enhetliga PDF.' },
    ],
    useCases: [
      { title: 'Anbud och offerter', description: 'Gör skannade bilagor, intyg och anbudstexter enhetliga i A4 före utskrift och inlämning.', icon: 'file-text' },
      { title: 'Integrera breda ekonomitabeller', description: 'Skala ner breda A3-kalkylblad så att de passar prydligt på A4-sidor.', icon: 'layout' },
      { title: 'Enhetliga bokskanningar', description: 'Ge skannade boksidor med varierande mått en helt konsekvent sidstorlek för lugnare läsning.', icon: 'book' },
    ],
    faq: [
      { question: 'Riskerar innehållet att dras ut eller förvrängas?', answer: 'Aldrig. Verktyget stöder både "Anpassa" (proportionell skalning med vita kanter) och "Fyll" (centrerad beskärning). Standardläget bevarar alltid originalproportionerna.' },
      { question: 'Förblir befintliga formulär och länkar klickbara?', answer: 'Ja. Algoritmen skalar även koordinaterna för anteckningar, så länkar, signaturfält och formulär hamnar på exakt rätt plats efter storleksändringen.' },
      { question: 'Finns det någon gräns för hur många sidor som kan skalas?', answer: 'Nej. Eftersom allt körs lokalt i din webbläsare kan du bearbeta dokument med hundratals sidor på några sekunder.' },
    ],
  },

  'handwriting-ink-contrast-booster': {
    title: 'Förstärk bläck i handskrift',
    metaDescription: 'Lyft fram blått och svart handskrivet bläck ur foton och skanningar, blek bort gulnat papper och öka läsbarheten kraftigt.',
    keywords: ['förstärk handskrift pdf', 'bläckkontrast pdf', 'blek skannat papper', 'skärp svag signatur', 'restaurera skanning'],
    description: `
      <p>Förstärk bläck i handskrift är räddningen när du ska digitalisera undertecknade avtal, anteckningar och äldre handskrifter.</p>
      <p>Skanningar av handskrivna dokument blir ofta grådassiga på grund av gulnat papper, skuggor från skannerglaset eller blekt bläck. Vanliga kontrastreglage mörkar ner hela bakgrunden, vilket bara gör resultatet sämre.</p>
      <p>Det här verktyget kombinerar <strong>kontrastbegränsad adaptiv histogramutjämning (CLAHE) och färgtonsbaserad separation</strong>. Lokalt i din webbläsare skiljer det ut blå och svarta bläckstreck från pappersbakgrunden, bleker bort skuggor och veck till rent vitt och ger blekta signaturer djup, skarp kontrast.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp handskrivet dokument', description: 'Välj en PDF med blekta signaturer, handskrivna anteckningar eller skisser.' },
      { step: 2, title: 'Ställ in bläckfilter', description: 'Välj vilken färgprofil som ska förstärkas (blått bläck, svart bläck eller båda) och justera skärpan.' },
      { step: 3, title: 'Förstärk och ladda ner', description: 'Klicka på verkställ för att rensa bakgrunden och ladda ner den skarpa, uppfräschade PDF-filen.' },
    ],
    useCases: [
      { title: 'Rädda undertecknade avtal', description: 'Fräscha upp svaga skanningar av signerade avtal med skarp namnteckning och kritvit A4-bakgrund.', icon: 'file-check' },
      { title: 'Arkivera handskrifter', description: 'Digitalisera dagböcker och anteckningsböcker med tydlig svart skrift utan åldersfläckar.', icon: 'book' },
      { title: 'Restaurera historiska liggare', description: 'Lyft fram svaga bläckanteckningar i äldre arkivböcker och journaler.', icon: 'archive' },
    ],
    faq: [
      { question: 'Hur skiljer sig detta från vanlig gråskalekonvertering?', answer: 'Vanlig gråskala förvandlar pappersskuggor till grå fläckar. Vår adaptiva algoritm skiljer ut bläckets färgspektrum och bleker bakgrunden till rent vitt samtidigt som penndragen hålls knivskarpa.' },
      { question: 'Försvinner känslan i handstilen?', answer: 'Nej. CLAHE-algoritmen arbetar på subpixelnivå och bevarar pennans naturliga tryck, linjebredd och karaktär.' },
      { question: 'Kan jag behålla röda stämplar i färg?', answer: 'Ja. Genom att aktivera bevarande av bläckfärg blir pappersbakgrunden vit och texten skarp medan röda stämplar och blå bläcksignaturer behåller sina klara färger.' },
    ],
  },

  'pdf-spine-bookbinder': {
    title: 'Beräkna bokryggens bredd',
    metaDescription: 'Beräkna bokryggens bredd utifrån sidantal och pappersvikt (g/m²) och generera en utskriftsklar omslagsmall med biglinjer.',
    keywords: ['beräkna bokrygg', 'bokryggsbredd', 'skapa bokomslag pdf', 'biglinjer omslag', 'limbindning tryckförberedelse'],
    description: `
      <p>Beräkna bokryggens bredd är ett oumbärligt prepress-verktyg för formgivare, egenutgivare och anbudsteam.</p>
      <p>Vid limbindning av tjocka kataloger, anbud och böcker krävs ett omslag med exakt beräknad ryggbredd. Om ryggen slår fel på ens 1 mm hamnar omslaget snett eller veckar sig. Att räkna om sidantal mot olika pappersvikter för hand är både omständligt och lätt att göra fel på.</p>
      <p>Verktyget använder ett <strong>fysikbaserat bibliotek för papperstjocklek per gramvikt (g/m² / GSM)</strong>. Ange bara sidantal och papperskvalitet (t.ex. 80 g/m² obestruket eller 100 g/m² bestruket) så räknas ryggbredden ut med mikrometerprecision, och ett tryckfärdigt omslag skapas komplett med fram- och baksida samt exakta biglinjer.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ange sidantal och papperstyp', description: 'Skriv in dokumentets sidantal och välj önskad papperskvalitet.' },
      { step: 2, title: 'Fyll i ryggtext', description: 'Ange boktitel och författare samt anpassa bakgrund för omslag och bokrygg.' },
      { step: 3, title: '3D-förhandsgranska och exportera', description: 'Snurra och granska boken i 3D-visningen och exportera en högupplöst vektor-PDF.' },
    ],
    useCases: [
      { title: 'Tjocka anbudspärmar', description: 'Ta fram proffsiga omslag med exakta ryggvikningar för omfattande anbudsunderlag.', icon: 'layers' },
      { title: 'Inbundna avhandlingar', description: 'Beräkna exakt ryggbredd för masteruppsatser och doktorsavhandlingar inför tryck.', icon: 'award' },
      { title: 'Egenutgivna bokomslag', description: 'Räkna enkelt ut rätt bokrygg innan du laddar upp filer till print-on-demand-tryckerier.', icon: 'book-open' },
    ],
    faq: [
      { question: 'Hur exakt är beräkningen av papperstjockleken?', answer: 'Mycket exakt. Biblioteket bygger på branschens standardvärden (t.ex. 70 g/m² = 0,09 mm, 80 g/m² = 0,10 mm, 150 g/m² bestruket = 0,125 mm) och har även en växel för dubbelsidigt tryck som halverar bladantalet automatiskt.' },
      { question: 'Är de exporterade omslagen färdiga för tryckeri?', answer: 'Ja. Filerna är vektorbaserade PDF-dokument med passmärken, färgskalor och ryggmarkeringar anpassade för både offset- och digitaltryck.' },
      { question: 'Kan jag ladda upp en bakgrundsbild som löper över hela bokryggen?', answer: 'Ja. Ladda upp din omslagsbild så anpassar verktyget grafiken sömlöst över fram-, rygg- och baksida.' },
    ],
  },

  'pdf-signature-anchor-helper': {
    title: 'Guide för signaturfält',
    metaDescription: 'Hitta automatiskt signaturrader i avtal och lägg till interaktiva vägledningspilar och hoppmärken för snabb signering.',
    keywords: ['hitta signaturfält pdf', 'signaturguide avtal', 'signaturmarkering pdf', 'undvik missade signaturer'],
    description: `
      <p>Guide för signaturfält ser till att inga underskrifter glöms bort i långa, flersidiga avtal.</p>
      <p>När sekretessavtal, hyreskontrakt eller bolagshandlingar skickas ut missar undertecknare ofta en signaturruta på någon sida, vilket leder till onödiga mejlvändor och fördröjda affärer.</p>
      <p>Verktyget använder <strong>semantisk regex-analys</strong> för att söka igenom dokumentet efter signaturmarkörer som <code>Signature:</code>, <code>Witness:</code> och motsvarande nyckelord, och använder sedan <code>pdf-lib</code> för att infoga interaktiva PDF-länkar och tydliga markeringar som guidar undertecknaren direkt till varje signaturfält.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp avtal', description: 'Ladda upp det PDF-avtal eller sekretessavtal som behöver signaturmarkeringar.' },
      { step: 2, title: 'Skanna signaturfält automatiskt', description: 'Granska de automatiskt hittade signaturplatserna och lägg till egna punkter vid behov.' },
      { step: 3, title: 'Infoga guider och spara', description: 'Klicka på verkställ för att skriva in de interaktiva pekmarkeringarna i PDF-filen.' },
    ],
    useCases: [
      { title: 'Sekretessavtal (NDA)', description: 'Lägg in tydliga guider intill varje signaturrad så att nyanställda och samarbetspartners inte missar någon underskrift.', icon: 'file-text' },
      { title: 'Hyres- och fastighetsavtal', description: 'Vägled flera parter genom långa avtal med tydligt färgkodade signaturflikar.', icon: 'users' },
      { title: 'Inköpsorder och attester', description: 'Lägg till interaktiva pekare på fakturor och inköpsorder för snabbare godkännanden.', icon: 'briefcase' },
    ],
    faq: [
      { question: 'Syns vägledningspilarna när avtalet skrivs ut?', answer: 'Nej. Markeringarna infogas med PDF-flaggan `Printable` avstängd, så de syns tydligt på dator och surfplatta men förblir helt osynliga vid utskrift.' },
      { question: 'Kan mottagaren enkelt hoppa mellan signaturfälten?', answer: 'Ja. Verktyget bygger in interna länkar så att mottagaren kan klicka i bokmärket för signaturguiden för att hoppa direkt till nästa signaturplats.' },
      { question: 'Fungerar verktyget på skannade dokument?', answer: 'Ja. Utöver textströmssökning analyserar layoutmotorn vågräta signaturlinjer och fältramar även på skannade sidor.' },
    ],
  },

  'pdf-lossless-slicer': {
    title: 'Förlustfri ritningsutskärning',
    metaDescription: 'Skär ut ett delområde ur stora CAD-ritningar, kartor eller diagram i PDF på strukturnivå — med bibehållen vektorskärpa och drastiskt mindre filstorlek.',
    keywords: ['vektorbeskärning pdf', 'förlustfri utskärning pdf', 'beskär cad-ritning', 'cropbox redigering', 'skär ut kartutsnitt'],
    description: `
      <p>Förlustfri ritningsutskärning är ett precisionsverktyg byggt för arkitekter, ingenjörer och kartspecialister.</p>
      <p>När du behöver plocka ut ett enskilt rum eller detaljutsnitt ur en enorm CAD-ritning eller karta i PDF blir vanliga skärmdumpar suddiga och pixliga. Traditionella beskärningsverktyg lägger bara en synlig mask över arket, vilket gör att en 100 MB-fil förblir lika tung och att dolt innehåll fortfarande finns kvar i filen.</p>
      <p>Det här verktyget uppdaterar sidans <code>/MediaBox</code>, <code>/CropBox</code> och <code>/BleedBox</code> på objektnivå. Det behåller målarean 100 % vektorbaserad (för skarp inzoomning i oändlighet) och rensar samtidigt bort överflödiga banor och bilder utanför rutan, vilket kan krympa filstorleken med upp till 95 %.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp stor ritning', description: 'Ladda upp en vektorrik CAD-ritning, GIS-karta eller högupplöst katalog i PDF-format.' },
      { step: 2, title: 'Rita utskärningsramen', description: 'Dra och anpassa den gröna skärramen över exakt det delområde du vill skära ut.' },
      { step: 3, title: 'Skär ut och ladda ner', description: 'Klicka på verkställ för att köra objektutskärningen och ladda ner din kompakta, förlustfria PDF.' },
    ],
    useCases: [
      { title: 'Detaljutsnitt ur CAD-ritningar', description: 'Skär ut exempelvis ett fläktrum eller installationsdetalj ur en 100 MB planritning för enkel delning med underentreprenörer.', icon: 'crop' },
      { title: 'Utsnitt ur GIS-kartor', description: 'Plocka ut ett knivskarpt, vektorbaserat kvartersutsnitt ur en stadskarta till en presentation utan kvalitetsförlust.', icon: 'map' },
      { title: 'Isolera tekniska figurer', description: 'Skär ut vetenskapliga illustrationer förlustfritt för inbäddning i rapporter och artiklar.', icon: 'image' },
    ],
    faq: [
      { question: 'Hur skiljer sig detta från vanlig beskärning?', answer: 'Vanlig beskärning ändrar bara den synliga ramen medan alla dolda vektorer ligger kvar i filen. Det här verktyget klipper bort överlappande vektorbanor och rensar bort bilder utanför området för både full isolering och minimal filstorlek.' },
      { question: 'Förblir textlagret sökbart?', answer: 'Ja. All text som ligger innanför det utskurna området förblir vektorbaserad, sökbar och markerbar.' },
      { question: 'Kan jag exportera utsnittet till SVG?', answer: 'Resultatet är en standardiserad vektor-PDF som du direkt kan skicka vidare till vårt verktyg PDF till SVG.' },
    ],
  },

  'pdf-scratchpad-canvas': {
    title: 'Anteckningsmarginal i PDF',
    metaDescription: 'Utöka PDF-sidor med rutade, linjerade eller Cornell-anpassade anteckningsmarginaler för uträkningar och tentastudier.',
    keywords: ['utöka pdf-marginal', 'anteckningsmarginal pdf', 'cornell-anteckningar pdf', 'rutat anteckningsfält pdf', 'studiemall pdf'],
    description: `
      <p>Anteckningsmarginal i PDF är en smart studiekamrat för studenter, forskare och alla som antecknar direkt på föreläsningsbilder och övningsuppgifter.</p>
      <p>När du löser tentamensuppgifter eller läser kurslitteratur på en surfplatta är sidmarginalerna ofta alldeles för smala. Att växla till en separat anteckningsapp bryter fokus, och att infoga tomma mellansidor gör att du inte ser uppgiften och din uträkning samtidigt.</p>
      <p>Verktyget utökar sidans <code>/MediaBox</code> på låg nivå med 200–250 pt åt höger eller nedåt och lägger in prydligt rutnät, linjer eller Cornell-mall i den nya ytan — så att du får en egen kladd- och anteckningsyta precis bredvid varje bild och uppgift.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp föreläsningsbilder', description: 'Välj din PDF med kurslitteratur, föreläsningsbilder eller övningsuppgifter.' },
      { step: 2, title: 'Välj marginal och mönster', description: 'Välj riktning för marginalutökningen (t.ex. högersida för surfplatta) och önskad anteckningsmall.' },
      { step: 3, title: 'Lägg till yta och ladda ner', description: 'Klicka på verkställ för att skapa de utökade sidorna med tydliga anteckningslinjer.' },
    ],
    useCases: [
      { title: 'Matematik- och fysikstudier', description: 'Lägg till rutad marginal bredvid tentauppgifter för att skriva härledningar och uträkningar direkt intill frågan.', icon: 'edit-3' },
      { title: 'Språk- och textanalys', description: 'Lägg till linjerade marginaler bredvid texter för glosor, översättningar och egna kommentarer.', icon: 'book' },
      { title: 'Granskning av ritningar', description: 'Skapa extra sidoplats bredvid ritningar för tekniska beräkningar och granskningsanteckningar.', icon: 'columns' },
    ],
    faq: [
      { question: 'Trycks originaltexten i min PDF ihop?', answer: 'Inte alls. Sidmåttet utökas utåt så att originalinnehållet behåller exakt samma layout, teckensnitt och upplösning medan den nya vita marginalen ritas till bredvid.' },
      { question: 'Fungerar det med ritpennor i vanliga anteckningsappar?', answer: 'Ja. De nya PDF-sidorna är helt standardkompatibla och fungerar direkt i appar som Goodnotes, Notability, Xodo och Adobe Acrobat.' },
      { question: 'Blir stödlinjerna för mörka och störande?', answer: 'Du kan välja mellan tre diskreta, ögonskonsamma färgtoner (mjuk blågrå, varm brun och ljus grön) med tunna linjer som hjälper utan att ta över från huvudinnehållet.' },
    ],
  },

  'photo-tiling-prepress': {
    title: 'Layout för pass- och ID-foton',
    metaDescription: 'Beskär och lägg ut pass- eller ID-foton i rutnät på standardfotopapper (5" eller 6") med exakta skärmärken för enkel klippning.',
    keywords: ['passfoto layout', 'skriv ut id-foto', 'passfoto på fotopapper', 'skärmärken id-foto', 'fotoark pdf'],
    description: `
      <p>Layout för pass- och ID-foton är ett kostnadseffektivt och exakt layoutverktyg för både privatpersoner och fotostudior.</p>
      <p>Att skriva ut passfoton, ID-foton eller körkortsbilder hemma leder lätt till fel mått, slöseri med fotopapper och sneda rader. Med det här verktyget skapar du enkelt ett färdigt fotoark på några sekunder.</p>
      <p>Verktyget använder en <strong>exakt prepress-rutnätsmotor</strong> som tar emot porträttfoton eller ID-bilder, beskär dem till standardformat (t.ex. 1"- eller 2"-format), räknar ut hur många kopior som ryms på 5"- eller 6"-fotopapper och lägger in fina skärmärken för smidig och rak klippning.</p>
    `,
    howToUse: [
      { step: 1, title: 'Ladda upp porträttfoto', description: 'Ladda upp ditt porträttfoto eller fram- och baksida av ett ID-kort.' },
      { step: 2, title: 'Välj papper och rutnät', description: 'Välj pappersstorlek (t.ex. 6") och önskat antal kopior (t.ex. 8 stycken 1"-foton).' },
      { step: 3, title: 'Skapa fotoark och exportera', description: 'Granska bilderna på arket och exportera en högupplöst, utskriftsklar PDF.' },
    ],
    useCases: [
      { title: 'Egna pass- och ID-foton', description: 'Lägg ut ditt mobiltagna porträttfoto på ett 6"-fotopapper och skriv ut 8 kopior till en bråkdel av studiokostnaden.', icon: 'user' },
      { title: 'Dubbelsidiga ID-kopior', description: 'Placera fram- och baksidan av ID-kort snyggt på A4- eller Letter-ark inför inlämning.', icon: 'file-text' },
      { title: 'Kontaktkartor i grupp', description: 'Ordna flera foton eller designskisser på samma ark för smidiga miniatyrutskrifter.', icon: 'grid' },
    ],
    faq: [
      { question: 'Stämmer de utskrivna måtten exakt med 1"- och 2"-standard?', answer: 'Ja. Rutnätsmotorn räknar i exakta PDF-punkter (72 pt = 1 tum), vilket ger 25 × 35 mm för 1"-foton och 35 × 49 mm för 2"-foton. Kom bara ihåg att välja "Verklig storlek / 100 %" i skrivarinställningarna.' },
      { question: 'Kan jag kombinera 1"- och 2"-foton på samma ark?', answer: 'Ja. Det finns färdiga kombinationsmallar (t.ex. 4 stycken 1" + 4 stycken 2") för att utnyttja fotopapperet maximalt.' },
      { question: 'Har mallen säkerhetsmarginal längs kanterna?', answer: 'Ja. Prepress-mallarna lämnar en säkerhetsmarginal på 4 mm runt papperskanten så att skrivarens pappersmatning inte kapar bilderna.' },
    ],
  },
};

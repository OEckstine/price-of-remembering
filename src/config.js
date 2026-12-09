export const NOW = 2025;
export const DEFAULT_BIRTH_YEAR = 1990;

const base = import.meta.env.BASE_URL;

export const ERAS = [
  { year: 1990, camera: "Dycam Model 1" },
  { year: 1995, camera: "Apple QuickTake 100" },
  { year: 2000, camera: "Nikon Coolpix 950" },
  { year: 2005, camera: "Canon PowerShot SD400" },
  { year: 2010, camera: "iPhone 4" },
  { year: 2015, camera: "12 MP phone camera" },
];
export const eraFor = (year) =>
  [...ERAS].reverse().find((e) => e.year <= year) ?? ERAS[0];
export const photoFor = (year) => `${base}photos/era-${eraFor(year).year}.jpg`;

export const CHAPTERS = [
  {
    year: 1990,
    title: "A photo of you, 1990",
    body: "This is a re-creation of an everyday digital photo from 1990. It would have been taken with a Dycam Model 1, the first consumer digital camera sold in the US: 376 × 240 pixels, black and white, and 32 photos before the camera's 1 MB of memory was full. Keeping this one photo cost almost 10 cents. A typical home computer's hard drive held about 40 MB, enough for roughly 1,300 of these photos and nothing else.",
    reporting: "",
    sources: [
      {
        label: "Digicam Museum: Dycam Model 1",
        url: "https://www.digitalkameramuseum.de/en/cameras/item/dycam-model-1",
      },
      {
        label: "DOS Days: Typical PCs in 1990",
        url: "https://www.dosdays.co.uk/topics/1990.php",
      },
    ],
  },
  {
    year: 1995,
    title: "Color, and a smaller dollar",
    body: "Apple's QuickTake 100 brought color: 640 × 480 pixels, eight photos to a camera. Each photo was four times the size, so even though storage kept getting cheaper, a dollar now held 38 photos of you instead of 79 the year before. The camera didn't save JPEGs, a standard first published in 1992. It used its own format, and within a year better compression in the QuickTake 150 doubled how many photos fit in the same memory.",
    reporting: "",
    sources: [
      {
        label: "Other World Computing: Apple QuickTake 100",
        url: "https://blog.macsales.com/64347-apple-quicktake-100-camera/",
      },
      {
        label: "PetaPixel: The life and legacy of the QuickTake",
        url: "https://petapixel.com/2025/06/07/the-life-death-and-legacy-of-apples-groundbreaking-quicktake-digital-camera",
      },
      {
        label: "ITU: History of the JPEG standard",
        url: "https://itu.int/en/journal/2020/001/Pages/13.aspx",
      },
    ],
  },
  {
    year: 2000,
    title: "Two megapixels",
    body: "The Nikon Coolpix 950 shot 1600 × 1200 photos, more than 20 times the detail of 1990. Once again the photo grew faster than storage got cheaper: a dollar held 331 photos, down from 931 in 1999. Storage was getting cheaper because of a new kind of read head. In 1997 IBM shipped hard drives with giant magnetoresistive (GMR) heads, sensitive enough to read data packed far more tightly. By 2000, every hard drive made used them.",
    reporting: "",
    sources: [
      {
        label: "Imaging Resource: Nikon Coolpix 950",
        url: "https://www.imaging-resource.com/PRODS/C950/950PICS.HTM",
      },
      {
        label: "Computer History Museum: Magnetoresistive read heads",
        url: "https://www.computerhistory.org/storageengine/magnetoresistive-read-head-hdd-introduced/",
      },
      {
        label: "StorageNewsletter: IBM Deskstar 16GP (1997)",
        url: "https://www.storagenewsletter.com/2019/01/09/history-1997-ibm-deskstar-16gp/",
      },
    ],
  },
  {
    year: 2005,
    title: "Five megapixels, and video",
    body: "A Canon PowerShot SD400 took 5 megapixel photos, about 1.5 MB each. A dollar held 1,670 of them, down from 2,212. Cameras also started recording video, and a child's archive grew about tenfold almost overnight. Drives kept up by standing magnetic bits on end instead of laying them flat, a technique called perpendicular recording. The first drive to use it shipped in 2005, inside a music player, and the technique went on to multiply hard drive capacity about eightfold.",
    reporting: "",
    sources: [
      {
        label: "Canon: PowerShot SD400 memory card capacity",
        url: "https://support.usa.canon.com/kb/s/article/ART121290",
      },
      {
        label: "Computer History Museum: Perpendicular recording arrives",
        url: "https://www.computerhistory.org/storageengine/perpendicular-magnetic-recording-arrives/",
      },
      {
        label: "Computer History Museum: PMR oral history",
        url: "https://computerhistory.org/collections/catalog/102717209",
      },
    ],
  },
  {
    year: 2010,
    title: "The camera in your pocket",
    body: "The iPhone 4 took 5 megapixel photos and HD video. The camera most families used was now a phone, always with them. A dollar held more than 16,000 photos. Prices didn't always fall, though. In 2011, floods shut hard drive factories in Thailand, which made 40 to 45 percent of the world's drives, and prices jumped about 73 percent. That's the bump in 2012.",
    reporting: "",
    sources: [
      {
        label: "Apple: iPhone 4 technical specifications",
        url: "https://support.apple.com/en-us/112562",
      },
      {
        label: "Computerworld: Thailand floods spur rush to SSDs",
        url: "https://www.computerworld.com/article/1475717/thailand-floods-spur-rush-to-ssds.html",
      },
      {
        label: "Tom's Hardware: HDDs return to pre-flood prices",
        url: "https://www.tomshardware.com/news/Thailand-Flood-Storage-Price-SSD,22150.html",
      },
    ],
  },
  {
    year: 2015,
    title: "Twelve megapixels",
    body: "Phone photos jumped to 12 megapixels, 4032 × 3024. For the last time in this story, a sharper photo meant a dollar held fewer of you: 12,061, down from 20,898 the year before. Around the same time, photos started living somewhere else. In 2015, Google Photos offered unlimited free storage for photos up to 16 megapixels, a bet that millions of photo libraries would help train its image recognition.",
    reporting: "",
    sources: [
      {
        label: "TechCrunch: Google Photos' unlimited free storage",
        url: "https://techcrunch.com/2015/05/28/free-dollars-and-fifty-free-cents/",
      },
      {
        label: "Digital Trends: Google gives free unlimited photo storage",
        url: "https://digitaltrends.com/?p=772554",
      },
    ],
  },
  {
    year: 2017,
    title: "Smaller files, same photo",
    body: "In 2017, Apple switched iPhones to HEIF for photos and HEVC for video, formats developed by the Moving Picture Experts Group. Both cut file sizes roughly in half without making photos or videos look worse. For the first time, the files shrank instead of storage.",
    reporting: "",
    sources: [
      {
        label: "9to5Mac: iOS 11's new HEIF/HEVC camera formats",
        url: "https://9to5mac.com/2017/06/08/ios-11s-new-heifhevc-camera-formats-will-save-you-50-on-storage/",
      },
      {
        label: "PetaPixel: iOS 11 formats cut storage use in half",
        url: "https://petapixel.com/2017/06/13/apple-ios-11-photo-video-formats-will-cut-storage-use-half",
      },
      {
        label: "iDownloadBlog: HEIF/HEVC vs JPEG/H.264",
        url: "https://www.idownloadblog.com/2017/09/23/how-to-heif-hevc/",
      },
    ],
  },
  {
    year: 2023,
    title: "The cheapest year to remember",
    body: "In 2023, a dollar could keep 27,307 photos of you, and one photo cost less than four thousandths of a cent to keep. Remembering had never been cheaper.",
    reporting: "",
    sources: [],
  },
  {
    year: 2025,
    title: "The price goes up",
    body: "Then storage got more expensive again. Western Digital raised hard drive prices in 2024, and by late 2025 drive prices were rising at their fastest pace in two years, pushed by AI data centers buying up high-capacity storage. A dollar now keeps 21,562 photos of you, down from 27,307 in 2023. For more than 30 years, storage got cheaper because the industry kept making more of it. Now the biggest buyer isn't families keeping photos.",
    reporting: "",
    sources: [
      {
        label: "Tom's Hardware: Perfect storm driving up storage costs",
        url: "https://www.tomshardware.com/pc-components/storage/perfect-storm-of-demand-and-supply-driving-up-storage-costs",
      },
      {
        label: "Tom's Hardware: HDD prices spike as AI infrastructure grows",
        url: "https://www.tomshardware.com/pc-components/hdds/hdd-prices-spike-as-ai-infrastructure-and-chinas-pc-push-collide-hard-drives-record-biggest-price-increase-in-eight-quarters-suppliers-warn-pressure-will-continue",
      },
      {
        label: "Tom's Hardware: Expect HDD, SSD shortages as AI grows",
        url: "https://www.tomshardware.com/pc-components/storage/expect-hdd-ssd-shortages-as-ai-rewrites-the-rules-of-storage-hierarchy-multiple-companies-announce-price-hikes-too",
      },
    ],
  },
];
export const chapterAt = (year) =>
  CHAPTERS.find((c) => c.year === year) ?? null;

export const LAYOUT = {
  minGap: 170,
  extraGap: 560,
  minCardWidth: 240,
  maxCardWidth: 480,
  focusWidth: 460,
  perspective: 1400,
};

export const CAMERA = {
  overview: { x: 270, y: 10, z: -600, span: 1450, tiltX: -24, turnY: -58 },
  step: { x: 230, y: -20, scale: 1, tiltX: -5, turnY: -16 },
  durationMs: 1100,
};

export const WHEEL_COOLDOWN_MS = 650;

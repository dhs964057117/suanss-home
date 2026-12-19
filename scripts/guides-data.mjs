export const GUIDES = [
  {
    slug: 'google-play-14-day-closed-testing',
    category: 'Android Publishing',
    title: 'Google Play 14-Day Closed Testing Guide: How Indie Developers Pass Production Review',
    description:
      'A practical engineering breakdown of Google Play closed testing rules for personal developer accounts: recruiting real device testers, maintaining a 14-day continuous streak, collecting actionable feedback, and answering the production access questionnaire.',
    published: '2026-12-11',
    readTime: '7 min read',
    relatedName: 'TestFlight for Android',
    relatedUrl: 'https://testflight.suanss.com/',
    relatedCta: 'Visit TestFlight Closed Testing',
    bodyHtml: `
      <p>Since Google Play introduced mandatory closed testing for new personal developer accounts, shipping an Android app to Production is no longer just compiling a signed AAB and filling out store graphics. Reviewers now look for sustained, genuine engagement from real testers across real hardware before unlocking public release.</p>
      <p>Most rejections do not happen because an app crashes on launch. They happen because developers treat the requirement as a passive 14-day countdown rather than an active quality feedback loop—leaving Google Play Console telemetry flat, with testers opting in once and never opening the app again.</p>

      <h2>What Google Play Actually Evaluates During Closed Testing</h2>
      <p>Google Play specifies at least 12 opted-in testers running continuously for 14 days (many teams target 20+ opted-in devices to absorb natural drop-off). Beyond raw headcount, production access reviewers evaluate signals across three areas:</p>
      <ul>
        <li><strong>Continuous daily engagement:</strong> Testers need to open and actually explore the app across multiple days, not just click the web opt-in link once and leave it installed untouched.</li>
        <li><strong>Hardware and Android version diversity:</strong> Real physical phones spanning multiple OEMs (Samsung, Pixel, Xiaomi, OnePlus) and OS API levels produce far healthier diagnostic coverage than idle or emulated instances.</li>
        <li><strong>Iterative updates from real feedback:</strong> Publishing at least one meaningful bug-fix or UX release during the 14-day window gives concrete evidence for the post-test questionnaire.</li>
      </ul>

      <h2>Common Failure Patterns That Trigger Production Rejection</h2>
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Failure Pattern</th>
              <th>What Reviewers See</th>
              <th>How to Prevent It</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Day-1 opt-in drop-off</td>
              <td>Testers install once on day 1 and generate zero foreground sessions afterwards</td>
              <td>Use structured daily check-ins (at least 15s+ real exploration) and reminder notifications</td>
            </tr>
            <tr>
              <td>Missing or broken opt-in track</td>
              <td>Wrong Google Group linked or country availability excludes half your testers</td>
              <td>Verify both Google Group membership and the Play Console "Join on Android" URL before Day 1</td>
            </tr>
            <tr>
              <td>Vague review questionnaire answers</td>
              <td>Generic responses claiming "all testers liked it" without concrete bug fixes</td>
              <td>Track reported issues with device models, OS versions, and changelog commits shipped in v+1</td>
            </tr>
            <tr>
              <td>Tester attrition mid-window</td>
              <td>Count dips below threshold because someone uninstalls on day 8</td>
              <td>Maintain a 15–20+ active physical device buffer rather than stopping at the bare minimum</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>A 14-Day Execution Workflow That Holds Up in Review</h2>
      <ol>
        <li><strong>Pre-flight check (Day 0):</strong> Set Countries/Regions in Play Console Closed Testing to All Countries (unless regionally restricted), bind a single Google Group email list, wait for Google Play review to approve the closed track release, and test the opt-in link from a secondary account first.</li>
        <li><strong>Onboard an oversubscribed fleet (Days 1–3):</strong> Aim for 18–25 real testers rather than 12 so occasional missed days never reset your safety margin. Document device models and Android versions as testers join.</li>
        <li><strong>Enforce real exploration (Days 4–10):</strong> Ask testers to exercise core user flows—login, offline behavior, dark mode, permissions—and submit structured feedback inside your tracker instead of plain "+1" comments.</li>
        <li><strong>Ship an updated AAB (Days 8–12):</strong> Fix at least two concrete usability issues or edge crashes reported by closed testers, bump <code>versionCode</code>, and highlight the delta in Play Console release notes.</li>
        <li><strong>Export evidence for Production Application (Day 14+):</strong> When Play Console enables "Apply for production", cite exact tester feedback themes, hardware models tested, and the specific fixes pushed before requesting approval.</li>
      </ol>

      <h2>Preparing Screenshots and Compliance Before Applying</h2>
      <p>Before submitting your Production application, verify your store listing graphics with <a href="https://preview.suanss.com/">AppPreviewed</a> so phone and tablet showcase slots meet Play Store resolution specs, and keep <a href="https://snapsaver.suanss.com/">SnapSaver</a> and <a href="https://xshare.suanss.com/">Xshare</a> privacy and test instructions updated for reviewers.</p>
    `,
  },
  {
    slug: 'local-wifi-direct-file-transfer-security',
    category: 'Android Networking',
    title: 'Wi-Fi Direct vs Local HTTP vs Cloud Relay: Choosing Secure Offline File Transfer on Android',
    description:
      'Compare throughput, encryption, firewall caveats, and Android permission boundaries across Wi-Fi Direct, same-router LAN sockets, local HTTP browser transfer, and cloud relays.',
    published: '2026-12-11',
    readTime: '6 min read',
    relatedName: 'Xshare: Local File Transfer',
    relatedUrl: 'https://xshare.suanss.com/',
    relatedCta: 'Explore Xshare Official Site',
    bodyHtml: `
      <p>Transferring multi-gigabyte videos, RAW photos, or project archives between an Android phone and a nearby laptop should not require uploading your private files to a remote cloud server only to download them three feet away. Local-network transfers eliminate bandwidth caps and cloud exposure, but different local transports carry very different security and compatibility trade-offs.</p>

      <h2>Three Local Transfer Architectures Compared</h2>
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Transport Mode</th>
              <th>Router Needed?</th>
              <th>Typical Throughput</th>
              <th>Encryption &amp; Trust Boundary</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Wi-Fi Direct / Local Hotspot</td>
              <td>No router required</td>
              <td>20–80+ MB/s depending on chipset</td>
              <td>WPA2/WPA3 group passphrase + app-layer AEAD (AES-256-GCM)</td>
            </tr>
            <tr>
              <td>App-to-App on Same LAN</td>
              <td>Shared Wi-Fi router</td>
              <td>Limited by AP airtime &amp; RSSI</td>
              <td>Session key exchange via QR public-key fingerprint + AES-256-GCM chunks</td>
            </tr>
            <tr>
              <td>Phone-to-Browser (Local HTTP)</td>
              <td>Same Wi-Fi or phone hotspot</td>
              <td>Fast in desktop browsers</td>
              <td>Plain local HTTP; verify SHA-256 checksums and use on trusted LANs only</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Why SHA-256 Verification and QR Fingerprints Matter</h2>
      <p>Local Wi-Fi networks suffer from two classes of risk that cloud HTTPS masks: partial packet drops during OS sleep cycles and unauthorized devices sharing a café or office SSID. A resilient local transfer protocol addresses both explicitly:</p>
      <ul>
        <li><strong>Short-lived QR invitations:</strong> Embedding the session ephemeral port, temporary token, and receiver public-key fingerprint inside a local QR code prevents passive sniffers on the same subnet from spoofing a peer.</li>
        <li><strong>Per-chunk authenticated encryption:</strong> Wrapping native Android-to-Android chunks in AES-256-GCM ensures both confidentiality and per-frame tamper detection without heavy TLS CA bootstrapping on dynamic RFC1918 IPs.</li>
        <li><strong>End-to-end SHA-256 digests:</strong> Checking file size alone misses corrupted tail bytes after interrupted sockets. Computing and comparing SHA-256 after completion guarantees byte-for-byte identity with the original source file.</li>
      </ul>

      <h2>Handling Android 12–15 Permission Constraints Cleanly</h2>
      <p>Older file-sharing apps demanded sweeping storage permissions (` + "`MANAGE_EXTERNAL_STORAGE`" + `) and coarse GPS permissions. Modern scoped-storage design uses the Android system picker (` + "`ACTION_OPEN_DOCUMENT`" + `), ` + "`NEARBY_WIFI_DEVICES`" + ` with ` + "`neverForLocation`" + ` on Android 13+, and short-lived foreground services that stop automatically when the sharing session expires.</p>
      <p>That exact architecture—zero account sign-in, Wi-Fi Direct QR codes, AES-256-GCM app chunks, SHA-256 checksums, and explicit browser session approval—is how <a href="https://xshare.suanss.com/">Xshare</a> keeps personal transfers inside your local room.</p>
    `,
  },
  {
    slug: 'android-hls-m3u8-mp4-playback-guide',
    category: 'Media & Downloads',
    title: 'Understanding HLS (M3U8) Streams vs MP4 Files on Android Browsers',
    description:
      'Technical comparison between progressive MP4 downloads and segmented HLS (.m3u8 / .ts / fMP4) adaptive streams, common playback blockers, and how HTTP range and DRM flags affect mobile saves.',
    published: '2026-12-11',
    readTime: '6 min read',
    relatedName: 'SnapSaver Browser',
    relatedUrl: 'https://snapsaver.suanss.com/',
    relatedCta: 'Visit SnapSaver Browser',
    bodyHtml: `
      <p>When saving permitted personal media or offline educational videos on Android, users frequently wonder why one video downloads instantly as a single <code>.mp4</code> file while another appears as dozens of small URLs or a tiny 2 KB <code>.m3u8</code> playlist text file. Understanding how modern web video delivery works explains both behavior and troubleshooting.</p>

      <h2>Progressive MP4 vs Adaptive HLS (.m3u8)</h2>
      <p>A progressive <strong>MP4</strong> sits at a single HTTP URL. Provided the server honors <code>Accept-Ranges: bytes</code>, a mobile download manager can split the file across concurrent range requests, pause cleanly, and resume from an exact byte offset if Wi-Fi switches to 5G.</p>
      <p><strong>HTTP Live Streaming (HLS)</strong> works completely differently:</p>
      <ul>
        <li><strong>Master playlist (<code>master.m3u8</code>):</strong> Lists multiple quality variants (1080p, 720p, 480p) and separate audio tracks using <code>#EXT-X-STREAM-INF</code> tags.</li>
        <li><strong>Media playlist (<code>index.m3u8</code>):</strong> Lists hundreds of 2–6 second segments (either MPEG-TS <code>.ts</code> chunks or fragmented MP4 <code>.m4s</code> chunks with an initialization segment <code>#EXT-X-MAP</code>).</li>
        <li><strong>Local assembly:</strong> Saving an HLS stream for offline playback requires fetching the playlist, resolving relative segment URIs, downloading each segment in order, and remuxing or concatenating them without timestamp drift.</li>
      </ul>

      <h2>Why Some Streams Fail to Save or Play</h2>
      <ol>
        <li><strong>Expired signed CDN tokens:</strong> Many video hosts sign playlist and segment URLs with short-lived query parameters (<code>Expires=</code>, <code>Signature=</code>). If a page sits idle for 20 minutes before starting the download, segment fetches return HTTP 403.</li>
        <li><strong>Referer or User-Agent validation:</strong> CDNs often reject direct segment requests that omit the page's original <code>Referer</code> header or session cookies.</li>
        <li><strong>Hardware DRM / EME streams:</strong> Encrypted streams marked with <code>#EXT-X-KEY</code> using Widevine/FairPlay keys cannot be decrypted outside protected media pipelines and are intentionally unsupported by standard browsers and sniffers.</li>
      </ol>

      <h2>Practical Tips for Reliable Mobile Downloads</h2>
      <p>On Android, multi-threaded segment fetching via WorkManager keeps background downloads alive across temporary network handoffs—an architecture explored in our open-source <a href="https://github.com/dhs964057117/Titan-Downloader" target="_blank" rel="noopener noreferrer">Titan-Downloader</a> library and delivered to end users in <a href="https://snapsaver.suanss.com/">SnapSaver Browser</a>.</p>
    `,
  },
  {
    slug: 'app-store-screenshot-sizes-checklist',
    category: 'App Release Ops',
    title: '2026 App Store & Google Play Screenshot Sizes and Store Listing Checklist',
    description:
      'Exact pixel dimensions, safe margins, device bezel guidelines, and localization tips for shipping crisp iOS App Store and Google Play Store screenshots without rejected builds.',
    published: '2026-12-11',
    readTime: '5 min read',
    relatedName: 'AppPreviewed Studio',
    relatedUrl: 'https://preview.suanss.com/',
    relatedCta: 'Open AppPreviewed Mockup Studio',
    bodyHtml: `
      <p>Releasing an app update shouldn't stall at midnight because App Store Connect rejects your PNG for having an alpha channel or wrong 6.9-inch dimensions. Keeping a verified screenshot dimension reference alongside a repeatable browser mockup workflow removes store-submission friction.</p>

      <h2>Required Display Resolutions Reference</h2>
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Storefront Slot</th>
              <th>Portrait Pixels (W × H)</th>
              <th>Landscape Pixels (W × H)</th>
              <th>Format Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>iPhone 6.9&quot; Display (16/17 Pro Max)</td>
              <td>1320 × 2868 or 1290 × 2796</td>
              <td>2868 × 1320 or 2796 × 1290</td>
              <td>JPEG or opaque PNG (no transparency)</td>
            </tr>
            <tr>
              <td>iPhone 6.5&quot; Fallback Display</td>
              <td>1284 × 2778 or 1242 × 2688</td>
              <td>2778 × 1284 or 2688 × 1242</td>
              <td>Required only if 6.9&quot; scaling differs</td>
            </tr>
            <tr>
              <td>iPad 13&quot; Display</td>
              <td>2064 × 2752 or 2048 × 2732</td>
              <td>2752 × 2064 or 2732 × 2048</td>
              <td>Mandatory if universal iPad support is enabled</td>
            </tr>
            <tr>
              <td>Google Play Phone Showcase</td>
              <td>1080 × 1920 (9:16 recommended)</td>
              <td>1920 × 1080 (16:9 recommended)</td>
              <td>Up to 8 screenshots per locale; min 320px, max 3840px</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Five Design Rules That Improve Store Conversion</h2>
      <ul>
        <li><strong>Lead with outcome, not UI labels:</strong> Put the user's goal in 5–7 words above the frame ("Share nearby without cloud uploads") rather than naming internal tabs.</li>
        <li><strong>Keep high contrast in both light and dark galleries:</strong> Storefront previews appear next to competitor cards on bright white or system-dark sheets; use clean solid or subtle gradient backdrops.</li>
        <li><strong>Avoid fake system status overlays that look dated:</strong> Clean hardware frames and high-DPI exports prevent compression mush inside Play Store thumbnails.</li>
        <li><strong>Flatten transparency before upload:</strong> App Store Connect strictly rejects PNG files containing an alpha channel; exporting crisp JPEG or non-alpha PNG avoids last-minute failures.</li>
      </ul>

      <h2>Zero-Upload Browser Mockups</h2>
      <p>When preparing pre-launch builds, uploading unreleased UI screenshots to random third-party design SaaS servers creates unnecessary IP exposure. You can compose angled frames, captions, badges, and exact store canvases locally inside <a href="https://preview.suanss.com/">AppPreviewed</a>—and shrink oversized store PNGs cleanly with <a href="https://imagetools.suanss.com/">CutImage</a>.</p>
    `,
  },
  {
    slug: 'client-side-image-compression-webp-jpeg',
    category: 'Web Performance',
    title: 'Client-Side Image Compression: Choosing Between WebP, JPEG, and PNG for Web Core Vitals',
    description:
      'How browser Canvas encoding works for WebP, JPEG, and PNG, why transparent PNGs bloat when quantized carelessly, and what happens to EXIF metadata in browser-local resizing.',
    published: '2026-12-11',
    readTime: '6 min read',
    relatedName: 'CutImage Online Tools',
    relatedUrl: 'https://imagetools.suanss.com/',
    relatedCta: 'Launch CutImage Compressor',
    bodyHtml: `
      <p>Oversized hero photos and uncropped PNG screenshots are consistently the top contributor to slow Largest Contentful Paint (LCP) scores. Modern browsers ship fast native encoders behind <code>HTMLCanvasElement.toBlob()</code>, enabling substantial weight savings without ever uploading private images to a server.</p>

      <h2>Choosing the Right Output Format</h2>
      <ul>
        <li><strong>WebP (Quality 78–85):</strong> Typically 25–35% smaller than comparable JPEG files and supports 8-bit alpha transparency—making it the default winner for web articles, product thumbnails, and app feature graphics.</li>
        <li><strong>JPEG (Quality 80–85):</strong> Best when strict legacy compatibility (older email clients, Play Console legacy slots, embedded hardware viewers) is required and zero transparency is needed.</li>
        <li><strong>PNG:</strong> Reserve for crisp geometric diagrams, pixel-exact UI captures, or favicons where chroma subsampling would soften fine 1px borders or text.</li>
      </ul>

      <h2>Two Canvas Pitfalls Engineers Should Know</h2>
      <ol>
        <li><strong>EXIF orientation and metadata stripping:</strong> Drawing an image onto an HTML5 Canvas decodes pixels in display order and intentionally strips embedded EXIF blocks—automatically protecting privacy by removing camera GPS coordinates, serial numbers, and shooting timestamps before publication.</li>
        <li><strong>Downscaling before compressing:</strong> Resizing a 4000×3000 camera photo down to a 1600px max width cuts raw pixel count by 84% before entropy coding even begins, yielding far better sharpness-per-kilobyte than aggressive quality reduction alone.</li>
      </ol>

      <h2>Batch Processing Privately in the Browser</h2>
      <p><a href="https://imagetools.suanss.com/">CutImage</a> implements batch compression, smart aspect cropping, favicon PNG sets, and SVG vector tracing strictly inside your local browser tab—ideal for prepping blog illustrations, GitHub README screenshots, and store assets in seconds.</p>
    `,
  },
  {
    slug: 'json-64-bit-integer-precision-guide',
    category: 'Developer Tooling',
    title: 'Why 64-Bit IDs Corrupt in JavaScript JSON.parse — And How to Inspect Payloads Safely',
    description:
      'Understand IEEE-754 53-bit integer limits (Number.MAX_SAFE_INTEGER), Snowflake ID silent rounding bugs in API debugging, and how string-preserving tokenizers prevent data loss.',
    published: '2026-12-11',
    readTime: '5 min read',
    relatedName: 'DevTools JSON Toolbox',
    relatedUrl: 'https://json.suanss.com/',
    relatedCta: 'Open DevTools JSON Formatter',
    bodyHtml: `
      <p>Have you ever copied an order ID or Twitter/Snowflake identifier like <code>1849203847561928374</code> from an API response into browser DevTools only to see it silently change to <code>1849203847561928400</code> when re-serialized? That silent corruption is one of the most expensive frontend-backend JSON bugs in production APIs.</p>

      <h2>The IEEE-754 53-Bit Ceiling</h2>
      <p>Although languages like Go (<code>int64</code>), Java (<code>long</code>), Rust (<code>i64</code>), and databases (PostgreSQL <code>BIGINT</code>) routinely store signed 64-bit integers up to 9,223,372,036,854,775,807, JavaScript stores all standard JSON numbers in 64-bit floating-point format (IEEE-754 double). Only <strong>53 bits</strong> belong to the significand—meaning exact integer precision stops at <code>Number.MAX_SAFE_INTEGER</code>:</p>
      <pre><code>Number.MAX_SAFE_INTEGER === 9007199254740991

// In native JS JSON.parse:
JSON.parse('{"id": 1849203847561928374}').id
// -> 1849203847561928400  (trailing digits silently lost!)</code></pre>

      <h2>How to Prevent Precision Loss Across Your Stack</h2>
      <ul>
        <li><strong>Serialize 64-bit IDs as JSON strings at the API boundary:</strong> Return <code>"id": "1849203847561928374"</code> (or Go's <code>json:",string"</code> struct tag) whenever browser clients consume the payload.</li>
        <li><strong>Use lossless token-level JSON formatters while debugging:</strong> Never paste sensitive or Snowflake-heavy payloads into generic pretty-printers backed blindly by <code>JSON.stringify(JSON.parse(input))</code>, which rewrites large integers permanently.</li>
        <li><strong>Verify JWT claims and Unix millisecond timestamps carefully:</strong> Combine raw payload inspection with exact timestamp conversion rather than guessing millisecond vs second units.</li>
      </ul>

      <h2>Browser-Local Token-Safe Debugging</h2>
      <p><a href="https://json.suanss.com/tools/json-formatter/">DevTools JSON Formatter</a> formats and validates JSON locally using text-preserving scanning, alongside timestamp conversion, JWT header/payload inspection, SHA/HMAC Web Crypto hashing, and TypeScript/Go struct generation—all without transmitting API keys or production records off your machine.</p>
    `,
  },
  {
    slug: 'android-scoped-storage-safe-photo-cleanup',
    category: 'Android Storage',
    title: 'Android Scoped Storage & Photo Cleanup Safety: How MediaStore Trash Prevents Data Loss',
    description:
      'How Android 11–15 Scoped Storage, READ_MEDIA_VISUAL_USER_SELECTED, and MediaStore.createTrashRequest let on-device photo organizers build yearly FlipBooks and swipe cleanup without permanent accidental deletion.',
    published: '2026-12-19',
    readTime: '6 min read',
    relatedName: 'TidyFlip：Memories & clean',
    relatedUrl: 'https://tidyflip.suanss.com/',
    relatedCta: 'Explore TidyFlip Official Site',
    bodyHtml: `
      <p>Cleaning up years of camera-roll clutter—duplicate burst shots, accidental pocket recordings, and old screenshots—should feel tactile and reversible rather than risky. Modern Android versions enforce strict Scoped Storage boundaries specifically so apps cannot silently delete or exfiltrate personal photos in the background.</p>

      <h2>Safe Deletion Under Android 11–15 MediaStore</h2>
      <ul>
        <li><strong>Selected photo access (Android 14+):</strong> Declaring <code>READ_MEDIA_VISUAL_USER_SELECTED</code> alongside media permissions lets users grant either full library access for yearly FlipBooks or partial photo access cleanly.</li>
        <li><strong>Two-step recoverable deletion:</strong> Calling <code>MediaStore.createTrashRequest()</code> instead of an immediate hard delete invokes Android's native system confirmation sheet and moves discarded clutter into the system trash bin, remaining recoverable for 30 days.</li>
        <li><strong>Zero-upload EXIF timeline clustering:</strong> Grouping thousands of photos into yearly memory FlipBooks, 12-month calendars, and MP4 recap clips relies strictly on local <code>MediaStore</code> queries and hardware codecs—no cloud indexing required.</li>
      </ul>

      <h2>Checklist for Private On-Device Photo Organizers</h2>
      <ol>
        <li>Keep visual clustering, duplicate scoring, and video encoding 100% offline with zero server uploads.</li>
        <li>Disable ad-id profiling inside diagnostic SDKs (<code>AD_STORAGE=denied</code>, <code>AD_PERSONALIZATION=denied</code>) so analytics never mixes with personal photo usage.</li>
        <li>Publish clear, transparent local data deletion guidance (for example via <code>/delete-account</code>) alongside Android system storage controls.</li>
      </ol>

      <h2>Tactile FlipBooks Without Cloud Lock-In</h2>
      <p><a href="https://tidyflip.suanss.com/">TidyFlip：Memories &amp; clean</a> applies this exact architecture—turning camera rolls into 3D yearly FlipBooks with date-aware calendar cleanup, shake-to-undo swipe gestures, and native Android system trash safety.</p>
    `,
  },
];

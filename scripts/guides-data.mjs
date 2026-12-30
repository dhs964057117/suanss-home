export const GUIDES = [
  {
    slug: 'google-play-14-day-closed-testing',
    category: 'Android Publishing',
    title: 'Google Play closed testing: who counts toward the 14 days?',
    description:
      'Check which testers qualify, account for a mid-test opt-out and document feedback when applying for Google Play production access.',
    published: '2026-12-11',
    modified: '2026-12-27',
    readTime: '2 min read',
    relatedName: 'TestFlight for Android',
    relatedUrl: 'https://testflight.suanss.com/',
    relatedCta: 'Visit TestFlight Closed Testing',
    bodyHtml: `
      <p>For personal developer accounts created after November 13, 2023, Google Play requires at least 12 testers who have each stayed opted in to the closed test for the previous 14 days when you apply. Check the <a href="https://support.google.com/googleplay/android-developer/answer/14151465?hl=en">Google Play testing requirements</a> and your Play Console dashboard before scheduling a release.</p>
      <h2>What if a tester leaves on day eight?</h2>
      <p>Suppose 12 people join on Monday and one opts out eight days later. A replacement joins that afternoon. The total is back to 12, but only 11 people in that group will have a continuous 14-day history on the original target date. The replacement needs their own full window. The other 11 keep their histories.</p>
      <p>If 13 people joined at the start and just one left, the remaining 12 can still qualify on the original schedule. Inviting someone or adding their address to a tester list does not complete their opt-in. Ask them to open the enrollment link using the Play account they will test with.</p>
      <h2>Collect feedback that helps you decide whether to ship</h2>
      <p>Continuous enrollment and actual product testing answer different questions. The published threshold counts testers and elapsed time. Google also asks how people used the app and what you changed. It does not specify a daily session length or a minimum number of bug fixes.</p>
      <ol>
        <li>Give each tester a realistic task, such as exporting a draft with the network disabled. Include the build number and expected outcome.</li>
        <li>Record the device, Android version, steps, actual outcome and whether the issue repeated. Remove personal details from examples.</li>
        <li>After a fix, repeat the original steps and record the result. Include remaining problems in your release decision.</li>
      </ol>
      <h2>Example of a useful test note</h2>
      <p>“On Android 14, denying photo access left the import screen blank. In the next build we added a retry button. The tester denied access again and could return to the picker without restarting.” This is an illustration. Use observations from your own test when you apply.</p>
      <p>Check eligibility in Play Console before applying. Meeting the enrollment threshold lets you request a review. Approval still depends on the review.</p>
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
    relatedUrl: 'https://imagetools.suanss.com/compress',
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
    relatedUrl: 'https://json.suanss.com/tools/json-formatter/',
    modified: '2026-12-27',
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
      <p><a href="https://json.suanss.com/tools/json-formatter/">DevTools JSON Formatter</a> preserves the original number tokens during formatting, minification and key sorting. Paste the raw response from the Network panel. The example above should still end in <code>8374</code> in both the tree and copied text. If the input already ends in <code>8400</code>, retrieve the original response before continuing. Duplicate keys can be merged when formatting or sorting.</p>
    `,
  },
  {
    slug: 'android-scoped-storage-safe-photo-cleanup',
    category: 'Android Storage',
    title: 'How to check whether an Android photo can be restored',
    description:
      'Use a disposable photo to check how selection, app undo, Android trash and permanent deletion work before cleaning up a gallery.',
    published: '2026-12-19',
    modified: '2026-12-27',
    readTime: '2 min read',
    relatedName: 'TidyFlip：Memories & clean',
    relatedUrl: 'https://tidyflip.suanss.com/',
    relatedCta: 'Explore TidyFlip Official Site',
    bodyHtml: `
      <p>A missing photo may be outside an app’s permission scope, waiting in a cleanup queue, or already in the gallery trash. Before acting on a large batch, check which of these states your app shows. Keep an independent backup of photos you cannot replace.</p>
      <h2>Try the full round trip with one test image</h2>
      <ol>
        <li>Take a disposable screenshot. Open it in the system gallery and note its time and folder. If the gallery syncs to a cloud account, check how it handles deletions on other devices.</li>
        <li>In TidyFlip, find that date on the calendar. Swipe the screenshot into Recently Deleted. Before confirming a system action, try the app’s undo gesture and check the selection again.</li>
        <li>Queue only the test image again. Read the Android prompt. If it says permanent deletion or you cannot tell which item is selected, cancel. A request to move an item to trash is the one to test.</li>
        <li>After confirming a move to trash, open the gallery’s Trash, Bin or Recently Deleted view. Check the item and its displayed expiry. Restore it, then reopen the original folder and verify that the full image opens.</li>
      </ol>
      <p>If the test image is missing at any step, stop before processing more files. Check the gallery account, storage location and photo permissions. Avoid emptying the bin or clearing app storage while investigating.</p>
      <h2>Why a photo may disappear from one app only</h2>
      <p>On Android 14 and later, you can grant access to selected photos. A photo can remain in the system gallery while an organizer cannot see it. Review the app’s Photos and videos permission and reselect the test image if needed. See <a href="https://developer.android.com/about/versions/14/changes/partial-photo-video-access">Android’s selected photos access guide</a>.</p>
      <h2>What the system confirmation means</h2>
      <p>On Android 11 and later, <a href="https://developer.android.com/training/data-storage/shared/media#remove-item">MediaStore distinguishes trash and deletion requests</a>. A trash request can mark selected items as trashed or restore them. A delete request can permanently remove them. An app’s pending list alone does not tell you which request was made.</p>
      <p>Android documents a typical trash lifetime of 30 days in <a href="https://developer.android.com/reference/android/provider/MediaStore.MediaColumns#DATE_EXPIRES">DATE_EXPIRES</a>. The actual expiry can vary, and a user can empty the bin earlier. Restore anything important promptly.</p>
      <p>For app preferences and local profile information, use the <a href="https://tidyflip.suanss.com/delete-account">TidyFlip local data guide</a>. Clearing an app’s data is a separate operation from restoring gallery media.</p>
    `,
  },
];

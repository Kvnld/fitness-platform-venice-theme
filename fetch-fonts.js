const https = require('https');
const fs = require('fs');
const path = require('path');

const fontsDir = path.join(__dirname, 'public', 'fonts');
if (!fs.existsSync(fontsDir)) {
    fs.mkdirSync(fontsDir, { recursive: true });
}

function fetch(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', d => data += d);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

function downloadFile(url, dest) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            response.pipe(file);
            file.on('finish', () => {
                file.close(resolve);
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => reject(err));
        });
    });
}

async function scrapeFonts() {
    try {
        const html = await fetch('https://www.venicevenice.com/');
        const cssLinks = [...html.matchAll(/href="([^"]+\.css[^"]*)"/g)].map(m => m[1]);

        let fontCss = '';

        for (let link of cssLinks) {
            if (!link.startsWith('http')) {
                link = 'https://www.venicevenice.com' + (link.startsWith('/') ? '' : '/') + link;
            }

            const cssParamsIndex = link.indexOf('?');
            const cssUrl = cssParamsIndex > -1 ? link.substring(0, cssParamsIndex) : link;
            const cssPath = new URL(cssUrl).pathname;
            const baseUrl = 'https://www.venicevenice.com' + cssPath.substring(0, cssPath.lastIndexOf('/'));

            const css = await fetch(link);
            const fontFaces = css.match(/@font-face\s*{[^}]+}/g) || [];

            for (const fontFace of fontFaces) {
                if (fontFace.includes('Editorial') || fontFace.includes('Cygnito')) {
                    console.log('Found font face:\n', fontFace.substring(0, 50) + '...');
                    const urls = [...fontFace.matchAll(/url\((['"]?)([^'"()]+)\1\)/g)].map(m => m[2]);

                    let newFontFace = fontFace;
                    for (const url of urls) {
                        if (url.includes('.woff') || url.includes('.woff2') || url.includes('.ttf')) {
                            let fontUrl = url;
                            if (fontUrl.startsWith('data:')) continue;

                            if (!fontUrl.startsWith('http')) {
                                // handle relative paths correctly
                                if (fontUrl.startsWith('../')) {
                                    const segments = baseUrl.split('/');
                                    segments.pop();
                                    fontUrl = segments.join('/') + fontUrl.substring(2);
                                } else if (fontUrl.startsWith('/')) {
                                    fontUrl = 'https://www.venicevenice.com' + fontUrl;
                                } else {
                                    fontUrl = baseUrl + '/' + fontUrl;
                                }
                            }

                            const filename = path.basename(new URL(fontUrl).pathname);
                            const dest = path.join(fontsDir, filename);

                            console.log('Downloading', fontUrl, 'to', dest);
                            try {
                                await downloadFile(fontUrl, dest);
                                newFontFace = newFontFace.replace(url, `/fonts/${filename}`);
                            } catch (e) {
                                console.error('Failed to download', fontUrl, e);
                            }
                        }
                    }
                    fontCss += newFontFace + '\n';
                }
            }
        }

        if (fontCss) {
            fs.writeFileSync(path.join(fontsDir, 'fonts.css'), fontCss);
            console.log('Fonts scraped and saved successfully.');
        } else {
            console.log('No matching fonts found.');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

scrapeFonts();

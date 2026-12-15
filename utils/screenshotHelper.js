const fs = require('fs');
const path = require('path');

class ScreenshotHelper {
  constructor(page, outputDir = path.resolve(process.cwd(), 'screenshots/failures')) {
    this.page = page;
    this.outputDir = outputDir;
  }

  ensureDir(dirPath = this.outputDir) {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  }

  sanitizeName(name = 'screenshot') {
    return String(name).replace(/[^a-zA-Z0-9-_]/g, '_');
  }

  async capture(label = 'screenshot', options = {}) {
    if (!this.page || this.page.isClosed()) {
      return null;
    }

    const targetDir = options.dir ? path.resolve(options.dir) : this.outputDir;
    this.ensureDir(targetDir);

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `${this.sanitizeName(label)}-${timestamp}.png`;
    const filePath = path.join(targetDir, fileName);

    await this.page.screenshot({
      path: filePath,
      fullPage: options.fullPage ?? true,
    });

    return filePath;
  }

  async captureOnFailure(testInfo, label = 'failure') {
    if (testInfo.status !== testInfo.expectedStatus) {
      const safeTitle = this.sanitizeName(`${testInfo.title}-${label}`);
      return this.capture(safeTitle, { fullPage: true });
    }
    return null;
  }
}

module.exports = { ScreenshotHelper };
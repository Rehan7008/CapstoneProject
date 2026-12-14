const { expect } = require('@playwright/test');

exports.ResizablePage = class ResizablePage {
    constructor(page) {
        this.page = page;
        this.resizableHeading = page.getByRole('heading', { name: /Resizable/i }).first();
        this.resizableBox = page.locator('#resizableBoxWithRestriction');
    }

    async verifyResizablePage() {
        await expect(this.page).toHaveURL(/resizable/i);
        await expect(this.resizableHeading).toBeVisible();
        await expect(this.resizableBox).toBeVisible();
    }

    async rightClickEdgeHoldAndDrag() {
        await this.resizableBox.scrollIntoViewIfNeeded();

        const initialStyle = await this.resizableBox.getAttribute('style');
        expect(initialStyle).toMatch(/width: 200px/i);
        expect(initialStyle).toMatch(/height: 200px/i);

        const box = await this.resizableBox.boundingBox();
        if (!box) {
            throw new Error('Could not get bounding box for #resizableBoxWithRestriction');
        }

        const deltaX = 250 - box.width;
        const deltaY = 250 - box.height;

        const edgeX = box.x + box.width - 2;
        const edgeY = box.y + box.height - 2;

        await this.page.mouse.move(edgeX, edgeY);
        await this.page.mouse.down({ button: 'right' });
        await this.page.mouse.move(edgeX + deltaX, edgeY + deltaY, { steps: 10 });


        const updatedStyle = await this.resizableBox.getAttribute('style');
        expect(updatedStyle).toMatch(/width: 250px/i);
        expect(updatedStyle).toMatch(/height: 250px/i);

        console.log('Updated style:', updatedStyle);
    }
};
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 }
  });
  const page = await context.newPage();

  try {
    console.log('Starting verification...');

    // 1. Home Page
    console.log('Visiting Home Page...');
    await page.goto('http://localhost:3000');
    await page.waitForSelector('text=Hikmaz Family Essentials');
    await page.screenshot({ path: '/home/jules/verification/screenshots/homepage.png' });

    // 2. Shop Page
    console.log('Visiting Shop Page...');
    await page.click('text=Shop');
    await page.waitForURL('**/shop');
    await page.waitForSelector('text=Categories');
    await page.screenshot({ path: '/home/jules/verification/screenshots/shop.png' });

    // 3. View Product
    console.log('Viewing product details...');
    // Click the specific product link
    await page.click('a[href="/products/1"]');
    await page.waitForURL('**/products/1');
    // Wait for the "Add to Cart" button which is unique to details page
    await page.waitForSelector('button:has-text("Add to Cart")');
    await page.screenshot({ path: '/home/jules/verification/screenshots/product_details.png' });

    // 4. Add to Cart
    console.log('Adding to cart...');
    await page.click('button:has-text("Add to Cart")');

    // Open cart (using the cart icon link)
    await page.click('a[href="/cart"]');
    await page.waitForURL('**/cart');
    await page.waitForSelector('text=Shopping Cart');
    await page.screenshot({ path: '/home/jules/verification/screenshots/cart.png' });

    // 5. Checkout
    console.log('Proceeding to checkout...');
    await page.click('text=Proceed to Checkout');
    await page.waitForURL('**/checkout');
    await page.waitForSelector('text=Checkout');
    await page.screenshot({ path: '/home/jules/verification/screenshots/checkout.png' });

    // Fill shipping info (Guest)
    console.log('Filling shipping info...');
    await page.fill('input[name="fullName"]', 'Test User');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="phone"]', '08012345678');
    await page.fill('textarea[name="address"]', '123 Test Street, Ikeja');
    await page.selectOption('select[name="state"]', 'Lagos');

    await page.click('button:has-text("Continue to Shipping")');
    await page.waitForSelector('text=Select Shipping Method');
    await page.screenshot({ path: '/home/jules/verification/screenshots/checkout_shipping.png' });

    // Select shipping (Standard is default)
    await page.click('button:has-text("Continue to Payment")');
    await page.waitForSelector('text=Select Payment Method');

    // Select Bank Transfer
    await page.click('text=Bank Transfer');
    await page.screenshot({ path: '/home/jules/verification/screenshots/checkout_payment.png' });

    // Place Order
    console.log('Placing order...');
    await page.click('button:has-text("Place Order")');
    await page.waitForURL('**/order-success/*');
    await page.waitForSelector('text=Order Received');
    await page.screenshot({ path: '/home/jules/verification/screenshots/order_success.png' });

    console.log('Verification successful!');
  } catch (error) {
    console.error('Verification failed:', error);
    await page.screenshot({ path: '/home/jules/verification/screenshots/error.png' });
    process.exit(1);
  } finally {
    await browser.close();
  }
})();

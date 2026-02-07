import time
from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()

    try:
        print("Navigating to http://localhost:8081...")
        # Initial load might take time for bundling
        page.goto("http://localhost:8081", timeout=120000)

        print("Waiting for 'Family Directory'...")
        # Wait for the text to appear
        page.wait_for_selector("text=Family Directory", timeout=60000)

        print("Verifying content...")
        # Check for member names
        if page.is_visible("text=John Doe"):
            print("Found John Doe")
        else:
            print("John Doe not found")

        if page.is_visible("text=Father"):
            print("Found Father")
        else:
            print("Father not found")

        # Take screenshot
        page.screenshot(path="verification.png")
        print("Screenshot saved to verification.png")

    except Exception as e:
        print(f"Error during verification: {e}")
        page.screenshot(path="verification_error.png")
    finally:
        browser.close()

if __name__ == "__main__":
    with sync_playwright() as playwright:
        run(playwright)

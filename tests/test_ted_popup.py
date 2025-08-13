from playwright.sync_api import sync_playwright
import time

def run(playwright):
    browser = playwright.chromium.launch(headless=False)
    page = browser.new_page()

    # Step 1: Open TED website
    page.goto("https://www.ted.com/")

    # Step 2: Handle cookies popup if visible
    try:
        page.wait_for_selector("button:has-text('Accept')", timeout=5000)
        page.click("button:has-text('Accept')")
        print("✅ Cookies popup closed")
    except:
        print("ℹ No cookies popup found")

    # Step 3: Search for a keyword
    page.fill("input[name='q']", "technology")
    page.keyboard.press("Enter")
    page.wait_for_load_state("networkidle")

    # Step 4: Click on first result
    page.click("article a >> nth=0")
    page.wait_for_load_state("networkidle")

    # Step 5: Click play button
    try:
        page.click("button[title='Play']")
        print("▶ Video play button clicked")
    except:
        print("⚠ Play button not found")

    # Step 6: Check if video is playing
    try:
        is_playing = page.locator("video").evaluate("video => !video.paused")
        if is_playing:
            print("🎥 Video is playing")
            time.sleep(10)  # Wait before closing
        else:
            print("⏸ Video is not playing")
    except:
        print("⚠ Could not verify video status")

    # Step 7: Close browser
    browser.close()

with sync_playwright() as playwright:
    run(playwright)

"""Page Object for the SauceDemo inventory (products) page."""
import re

from playwright.sync_api import Page, expect


class InventoryPage:
    def __init__(self, page: Page) -> None:
        self.page = page
        self.title = page.locator(".title")
        self.inventory_items = page.locator(".inventory_item")
        self.sort_dropdown = page.locator('[data-test="product-sort-container"]')
        self.cart_link = page.locator(".shopping_cart_link")
        self.cart_badge = page.locator(".shopping_cart_badge")

    def expect_loaded(self) -> None:
        expect(self.page).to_have_url(re.compile(r"inventory\.html"))
        expect(self.title).to_have_text("Products")

    def add_item_to_cart(self, item_name: str) -> None:
        item = self.inventory_items.filter(has_text=item_name)
        item.get_by_role("button", name="Add to cart").click()

    def item_prices(self) -> list[float]:
        texts = self.page.locator(".inventory_item_price").all_text_contents()
        return [float(t.replace("$", "")) for t in texts]

    def sort_by(self, option: str) -> None:
        self.sort_dropdown.select_option(option)

    def expect_cart_count(self, count: int) -> None:
        expect(self.cart_badge).to_have_text(str(count))

    def open_cart(self) -> None:
        self.cart_link.click()

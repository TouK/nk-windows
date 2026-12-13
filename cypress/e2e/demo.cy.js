context("WM", () => {
  const screenshotConfig = { blackout: ["ol[role='tree']"] };
  const defaultWait = 800;

  beforeEach(() => {
    cy.visit("iframe.html?args=&id=demo--defult&viewMode=story");
  });

  it("should open window", () => {
    cy.contains("with title").click();
    cy.get("[data-testid='window-frame']").should("be.visible").as("window");
    cy.get("@window").matchImage({ screenshotConfig });
  });

  it("should maximize/restore window", () => {
    cy.contains("with title").click();
    cy.get("[data-testid='window-frame']").should("be.visible").as("window");
    cy.document().matchImage({ screenshotConfig });
    cy.get("@window").contains("with title").dblclick();
    cy.document().matchImage({ screenshotConfig });
    cy.get("button[name='zoom']").click();
    cy.document().matchImage({ screenshotConfig });
    cy.get("@window").contains("close all").click();
  });

  it("should prevent window from going offscreen", () => {
    cy.contains("danger").click();
    cy.get("[data-testid='window-frame']").should("be.visible").as("window");
    cy.contains("to bottom").should("be.disabled");
    cy.document().matchImage({ screenshotConfig });
    cy.viewport(500, 500);
    cy.wait(defaultWait);
    cy.get("[data-testid='window-frame']").matchImage({ screenshotConfig });
    cy.contains("to bottom").should("be.enabled");
    cy.viewport(1280, 720);
    cy.wait(defaultWait);
    cy.contains("to bottom").should("be.disabled");
    cy.contains("add line").should("be.visible").click().click().click();
    cy.contains("to bottom").should("be.enabled");
    cy.document().matchImage({ screenshotConfig });
  });

  it("should prevent window from going offscreen (minimal size)", () => {
    cy.contains("minimal size").click();
    cy.get("[data-testid='window-frame']").should("be.visible").as("window");
    cy.contains("to bottom").should("be.disabled");
    cy.document().matchImage({ screenshotConfig });
    cy.viewport(500, 500);
    cy.wait(defaultWait);
    cy.get("[data-testid='window-frame']").matchImage({ screenshotConfig });
    cy.contains("to bottom").should("be.enabled");
    cy.viewport(1280, 720);
    cy.wait(defaultWait);
    cy.contains("to bottom").should("be.disabled");
    cy.contains("add line").should("be.visible").click().click().click();
    cy.contains("to bottom").should("be.enabled");
    cy.document().matchImage({ screenshotConfig });
  });

  it("should expand window to viewport edge on resize handle double click", () => {
    const margin = 10;
    // cy.dblclick() fires mouseup before React commits the resize start, so the resize would never stop
    const click = (handle) => {
      cy.get("@window").find(handle).trigger("mousedown", { button: 0, force: true });
      cy.wait(50);
      cy.get("@window").find(handle).trigger("mouseup", { force: true });
    };
    const doubleClick = (handle) => {
      click(handle);
      click(handle);
    };
    cy.viewport(1280, 720);
    cy.contains("not modal").click();
    cy.get("[data-testid='window-frame']").should("be.visible").as("window");
    cy.get("@window").then(($window) => {
      const { left, bottom } = $window[0].getBoundingClientRect();
      doubleClick(".resize-handle-top");
      cy.get("@window").should(($el) => {
        const box = $el[0].getBoundingClientRect();
        expect(box.top).to.be.closeTo(margin, 1);
        expect(box.left).to.be.closeTo(left, 1);
        expect(box.bottom).to.be.closeTo(bottom, 1);
      });
    });
    doubleClick(".resize-handle-bottomRight");
    cy.get("@window").should(($el) => {
      const box = $el[0].getBoundingClientRect();
      expect(box.top).to.be.closeTo(margin, 1);
      expect(box.right).to.be.closeTo(1280 - margin, 1);
      expect(box.bottom).to.be.closeTo(720 - margin, 1);
    });
  });

  it("should restore window to its position and content size", () => {
    cy.viewport(1280, 720);
    cy.contains("button", /^add\(\)$/).click();
    cy.get("[data-testid='window-frame']").should("be.visible").as("window");
    cy.get("@window").contains("button", "add line").click();
    cy.wait(defaultWait);
    cy.get("@window").then(($window) => {
      const { left, top, height } = $window[0].getBoundingClientRect();
      cy.get("@window").find("button[name='zoom']").click();
      cy.get("@window").should(($el) => {
        expect($el[0].getBoundingClientRect().top).to.be.closeTo(0, 1);
      });
      cy.get("@window").find("button[name='zoom']").click();
      cy.get("@window").should(($el) => {
        const box = $el[0].getBoundingClientRect();
        expect(box.left).to.be.closeTo(left, 1);
        expect(box.top).to.be.closeTo(top, 1);
        expect(box.height).to.be.closeTo(height, 1);
        expect($el[0].style.height).to.equal("auto");
      });
      cy.get("@window").contains("button", "add line").click();
      cy.get("@window").should(($el) => {
        expect($el[0].getBoundingClientRect().height).to.be.greaterThan(height + 1);
      });
    });
  });

  it("should center window opened maximized on restore", () => {
    cy.viewport(1280, 720);
    cy.contains("button", /^add\(danger, maximized\)$/).click();
    cy.get("[data-testid='window-frame']").should("be.visible").as("window");
    cy.wait(defaultWait);
    cy.get("@window").find("button[name='zoom']").click();
    cy.get("@window").should(($el) => {
      const box = $el[0].getBoundingClientRect();
      expect(box.height).to.be.lessThan(720 - 20);
      expect(box.left + box.width / 2).to.be.closeTo(1280 / 2, 1);
      expect($el[0].style.height).to.equal("auto");
    });
  });

  it("should not start a text selection when dragging a window", () => {
    cy.viewport(1280, 720);
    cy.contains("not modal").click();
    cy.contains("not modal").click();
    cy.get("[data-testid='window-frame']").should("have.length", 2);
    cy.get("[data-testid='window-frame']").first().as("first");
    cy.get("[data-testid='window-frame']").last().as("second");
    cy.get("@second").should(($el) => {
      expect($el[0].contains($el[0].ownerDocument.activeElement)).to.equal(true);
    });

    // the browser starts a selection on mousedown, it would grow over the page while dragging
    cy.get("@first")
      .find(".drag-handle")
      .first()
      .then(($handle) => {
        const { left, top } = $handle[0].getBoundingClientRect();
        const event = new MouseEvent("mousedown", { bubbles: true, cancelable: true, button: 0, clientX: left + 5, clientY: top + 5 });
        $handle[0].dispatchEvent(event);
        expect(event.defaultPrevented).to.equal(true);
      });
    cy.get("@first").find(".drag-handle").first().trigger("mouseup", { force: true });

    // the window still gets focus and comes to front
    cy.get("@first").should(($el) => {
      expect($el[0].contains($el[0].ownerDocument.activeElement)).to.equal(true);
    });
    cy.get("[data-testid='window-frame']").should(($frames) => {
      const zIndex = (el) => Number(el.parentElement.style.zIndex);
      expect(zIndex($frames[0])).to.be.greaterThan(zIndex($frames[1]));
    });
  });

  it("should keep the window on its own compositing layer only while it moves", () => {
    cy.contains("not modal").click();
    cy.get("[data-testid='window-frame']").should("be.visible").as("window");
    // a permanent layer makes backdrop-filter inside SVG foreignObject of the content flicker in Chrome on macOS
    cy.get("@window").should("have.css", "will-change", "auto");
    cy.get("@window").find(".drag-handle").first().trigger("mousedown", 5, 5, { button: 0 });
    cy.get("@window").should("have.css", "will-change", "transform");
    cy.get("@window").find(".drag-handle").first().trigger("mouseup", { force: true });
    cy.get("@window").should("have.css", "will-change", "auto");
  });

  it("should round translation coords", () => {
    cy.contains("not modal").click();
    cy.get("[data-testid='window-frame']")
      .should("be.visible")
      .should(($el) => {
        const { top, left } = $el[0].getBoundingClientRect();
        expect(top).to.eq(Math.round(top));
        expect(left).to.eq(Math.round(left));
      });
  });

  it("should respect layoutData position", () => {
    cy.viewport(1000, 1000);
    cy.contains("initial position").click();
    cy.get("[data-testid='window-frame']")
      .should("be.visible")
      .should(($el) => {
        const { top, left, right, bottom } = $el[0].getBoundingClientRect();
        expect(top).to.eq(50);
        expect(left).to.eq(200);
        expect(right).to.eq(950);
        expect(bottom).to.eq(800);
      });
  });

  it("should allow global windows", () => {
    cy.contains("global").click();
    cy.contains("[data-testid='window-frame']", "global").should("be.visible").as("window1");
    cy.wait(1000);
    cy.contains("initial position").click();
    cy.contains("[data-testid='window-frame']", "initial position").should("be.visible").as("window2");
    cy.get("@window2").should("be.visible");
    // the global window stays above the modal mask, the modal window opened later covers its right part
    cy.get("@window1").should(($el) => {
      const box = $el[0].getBoundingClientRect();
      const hit = $el[0].ownerDocument.elementFromPoint(box.left + 20, box.top + box.height / 2);
      expect($el[0].contains(hit)).to.equal(true);
    });
  });
});

context("WM with custom surface", () => {
  beforeEach(() => {
    cy.viewport(1280, 720);
    cy.visit("iframe.html?args=&id=demo--custom-surface&viewMode=story");
  });

  const getSurface = () => cy.get("[data-testid='window']").parent();

  it("should draw the window with the custom surface", () => {
    cy.contains("with title").click();
    cy.get("[data-testid='window-frame']").should("be.visible").as("window");
    getSurface().as("surface");

    // the frame only positions the window, the look comes from the surface
    cy.get("@window").should(($el) => {
      const style = getComputedStyle($el[0]);
      expect(style.backgroundColor).to.equal("rgba(0, 0, 0, 0)");
      expect(style.boxShadow).to.equal("none");
    });
    cy.get("@surface").should(($el) => {
      const style = getComputedStyle($el[0]);
      expect(style.borderTopLeftRadius).to.equal("24px");
      expect(style.overflow).to.equal("hidden");
      // focused window (autofocus), state from the surface props
      expect(style.boxShadow).to.contain("rgba(0, 130, 194, 0.8)");
    });

    // the surface fills the frame and its rounded corner is not drawn
    cy.get("@window").should(($el) => {
      const frame = $el[0].getBoundingClientRect();
      const surface = $el[0].querySelector("[data-testid='window']").parentElement;
      const box = surface.getBoundingClientRect();
      expect(box.width).to.be.closeTo(frame.width, 1);
      expect(box.height).to.be.closeTo(frame.height, 1);
      const doc = $el[0].ownerDocument;
      expect(surface.contains(doc.elementFromPoint(frame.left + 2, frame.top + 2))).to.equal(false);
      expect(surface.contains(doc.elementFromPoint(frame.left + frame.width / 2, frame.top + 2))).to.equal(true);
    });

    // maximized window gets square corners
    cy.get("@window").find("button[name='zoom']").click();
    cy.get("@window").should(($el) => {
      expect($el[0].getBoundingClientRect().top).to.be.closeTo(0, 1);
    });
    cy.get("@surface").should(($el) => {
      expect(getComputedStyle($el[0]).borderTopLeftRadius).to.equal("0px");
    });
  });

  it("should give window data to the surface through a window hook", () => {
    cy.contains("button", /^add\(danger\)$/).click();
    cy.get("[data-testid='window-frame']").should("be.visible");
    getSurface().should(($el) => {
      expect(getComputedStyle($el[0]).backgroundColor).to.equal("rgba(255, 120, 120, 0.35)");
    });
  });
});

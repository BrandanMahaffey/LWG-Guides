const HOME_URL = new URL("../../", window.location.href).href

function goBack() {
  const referrer = document.referrer ? new URL(document.referrer) : undefined
  // A bookmarked graphic page redirects here; returning to that stub would loop.
  if (
    referrer &&
    !/\/graphics\/(?:decision-making-skeleton|opening-response-guide)(?:\.html|\/)?$/i.test(
      referrer.pathname,
    )
  ) {
    window.location.assign(referrer)
    return
  }
  window.location.assign(HOME_URL)
}

function initViewerBrowse() {
  const nav = document.createElement("nav")
  nav.className = "viewer-browse"
  nav.setAttribute("aria-label", "Browse")
  const tree = document.createElement("details")
  tree.className = "browse-tree"
  const heading = document.createElement("summary")
  heading.textContent = "Browse"
  tree.append(heading)

  const groups = [
    [
      "Graphics",
      [
        ["Decision Making Skeleton", "static/Graphics/decision_making_skeleton.html"],
        ["Opening Response Guide", "static/Graphics/Opening_Response_Guide.html"],
      ],
    ],
    [
      "Guides",
      [
        ["1-1-1 Guide", "guides/1-1-1-guide"],
        ["2 Den", "guides/2-den"],
        ["Beast Guide", "guides/beast-guide"],
        ["Rax Guide", "guides/rax-guide"],
      ],
    ],
  ]
  const currentPath = window.location.pathname.replace(/\.html$/i, "").toLowerCase()
  for (const [title, resources] of groups) {
    const group = document.createElement("details")
    group.className = "browse-group"
    group.open = true
    const summary = document.createElement("summary")
    summary.textContent = title
    group.append(summary)
    const links = document.createElement("div")
    links.className = "browse-links"
    for (const [label, path] of resources) {
      const link = document.createElement("a")
      link.textContent = label
      link.href = new URL(path, HOME_URL).href
      if (new URL(link.href).pathname.replace(/\.html$/i, "").toLowerCase() === currentPath) {
        link.setAttribute("aria-current", "page")
      }
      links.append(link)
    }
    group.append(links)
    tree.append(group)
  }

  const narrow = window.matchMedia("(max-width: 800px)")
  tree.open = !narrow.matches
  narrow.addEventListener("change", (event) => {
    tree.open = !event.matches
  })
  nav.append(tree)
  document.body.prepend(nav)
}

function initGraphicViewer() {
  const viewport = document.getElementById("viewport")
  const canvas = document.getElementById("canvas")
  const img = document.getElementById("img")
  if (!viewport || !canvas || !img || viewport.dataset.viewerReady) return
  initViewerBrowse()
  viewport.dataset.viewerReady = "1"

  function graphicSize(el) {
    if (el.tagName.toLowerCase() === "svg") {
      const vb = el.viewBox.baseVal
      if (vb && vb.width > 0) return { w: vb.width, h: vb.height }
      return {
        w: parseFloat(el.getAttribute("width")),
        h: parseFloat(el.getAttribute("height")),
      }
    }
    return { w: el.naturalWidth, h: el.naturalHeight }
  }

  let scale = 1
  let renderedScale
  let graphicWidth = 0
  let graphicHeight = 0
  let offsetX = 0
  let offsetY = 0
  let isDragging = false
  let startX, startY, startOffsetX, startOffsetY

  function applyTransform() {
    // Resize the vector viewport instead of magnifying a composited text layer.
    if (renderedScale !== scale) {
      img.style.width = `${graphicWidth * scale}px`
      img.style.height = `${graphicHeight * scale}px`
      renderedScale = scale
    }
    const pixelRatio = window.devicePixelRatio
    const x = Math.round(offsetX * pixelRatio) / pixelRatio
    const y = Math.round(offsetY * pixelRatio) / pixelRatio
    canvas.style.transform = `translate(${x}px, ${y}px)`
  }

  function fitToScreen() {
    const vw = viewport.clientWidth
    const vh = viewport.clientHeight
    if (vw < 1 || vh < 1 || graphicWidth < 1 || graphicHeight < 1) return
    scale = Math.min(vw / graphicWidth, vh / graphicHeight) * 0.95
    offsetX = (vw - graphicWidth * scale) / 2
    offsetY = (vh - graphicHeight * scale) / 2
    applyTransform()
  }

  function zoomIn() {
    const cx = viewport.clientWidth / 2
    const cy = viewport.clientHeight / 2
    zoomAt(cx, cy, 1.25)
  }

  function zoomOut() {
    const cx = viewport.clientWidth / 2
    const cy = viewport.clientHeight / 2
    zoomAt(cx, cy, 0.8)
  }

  function resetZoom() {
    scale = 1
    offsetX = (viewport.clientWidth - graphicWidth) / 2
    offsetY = (viewport.clientHeight - graphicHeight) / 2
    applyTransform()
  }

  function zoomAt(cx, cy, factor) {
    const newScale = Math.min(Math.max(scale * factor, 0.1), 8)
    offsetX = cx - (cx - offsetX) * (newScale / scale)
    offsetY = cy - (cy - offsetY) * (newScale / scale)
    scale = newScale
    applyTransform()
  }

  window.goBack = goBack
  window.fitToScreen = fitToScreen
  window.zoomIn = zoomIn
  window.zoomOut = zoomOut
  window.resetZoom = resetZoom

  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault()
      const rect = viewport.getBoundingClientRect()
      const cx = e.clientX - rect.left
      const cy = e.clientY - rect.top
      const factor = e.deltaY < 0 ? 1.1 : 0.9
      zoomAt(cx, cy, factor)
    },
    { passive: false },
  )

  viewport.addEventListener("mousedown", (e) => {
    isDragging = true
    startX = e.clientX
    startY = e.clientY
    startOffsetX = offsetX
    startOffsetY = offsetY
  })

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return
    offsetX = startOffsetX + (e.clientX - startX)
    offsetY = startOffsetY + (e.clientY - startY)
    applyTransform()
  })

  window.addEventListener("mouseup", () => {
    isDragging = false
  })

  let lastTouchDist = null
  viewport.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      isDragging = true
      startX = e.touches[0].clientX
      startY = e.touches[0].clientY
      startOffsetX = offsetX
      startOffsetY = offsetY
    }
  })

  viewport.addEventListener(
    "touchmove",
    (e) => {
      e.preventDefault()
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX
        const dy = e.touches[0].clientY - e.touches[1].clientY
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (lastTouchDist) {
          const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2
          const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2
          zoomAt(cx, cy, dist / lastTouchDist)
        }
        lastTouchDist = dist
      } else if (e.touches.length === 1 && isDragging) {
        offsetX = startOffsetX + (e.touches[0].clientX - startX)
        offsetY = startOffsetY + (e.touches[0].clientY - startY)
        applyTransform()
      }
    },
    { passive: false },
  )

  viewport.addEventListener("touchend", () => {
    isDragging = false
    lastTouchDist = null
  })

  function scheduleFitToScreen() {
    requestAnimationFrame(() => {
      if (viewport.clientWidth < 1 || viewport.clientHeight < 1) return
      fitToScreen()
    })
  }

  function ready() {
    ;({ w: graphicWidth, h: graphicHeight } = graphicSize(img))
    fitToScreen()
    requestAnimationFrame(fitToScreen)
  }

  if (img.tagName.toLowerCase() === "svg") {
    ready()
  } else {
    img.onload = ready
    if (img.complete) ready()
  }

  window.addEventListener("resize", scheduleFitToScreen)
  window.addEventListener("load", scheduleFitToScreen)
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) scheduleFitToScreen()
  })
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(scheduleFitToScreen).observe(viewport)
  }
}

window.goBack = goBack

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initGraphicViewer)
} else {
  initGraphicViewer()
}

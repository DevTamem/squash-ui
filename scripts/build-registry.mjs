import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://squash-ui.vercel.app"
).replace(/\/+$/, "");
const REGISTRY_DIR = path.join(ROOT, "src", "registry");
const LIB_SPRINGS_PATH = path.join(REGISTRY_DIR, "lib", "springs.ts");
const COMPONENTS_DIR = path.join(REGISTRY_DIR, "components");
const OUTPUT_DIR = path.join(ROOT, "public", "r");
const ROOT_REGISTRY_PATH = path.join(ROOT, "registry.json");

const FORBIDDEN_IMPORT_PATTERNS = [
  /from\s+["']@\/components\//,
  /from\s+["']@\/app\//,
  /from\s+["']@\/content\//,
  /import\(["']@\/components\//,
  /import\(["']@\/app\//,
  /import\(["']@\/content\//,
];

const COMPONENT_METADATA = {
  "squash-button": {
    title: "SquashButton",
    description:
      "A tactile button primitive with bottom-anchored, volume-preserving squash-and-stretch spring physics.",
  },
  "hop-tabs": {
    title: "HopTabs",
    description:
      "A segmented tab bar whose active pill hops in a subtle parabolic arc with takeoff and landing squash-and-stretch.",
  },
  "anticipation-toggle": {
    title: "AnticipationToggle",
    description:
      "A switch whose thumb pulls back in anticipation before snapping across with a mid-flight stretch and spring settle.",
  },
  "drop-badge": {
    title: "DropBadge",
    description:
      "A badge or status dot that drops in under gravity, squashes flat on impact, and wobbles to rest.",
  },
  "hold-button": {
    title: "HoldButton",
    description:
      "A hold-to-confirm button with a monochrome progress fill, anticipation squash during press, and a crisp spring pop on completion.",
  },
  "bouncy-text": {
    title: "BouncyText",
    description:
      "Per-character kinetic typography with gravity drop or pop entrances and interactive letter squash-and-hop physics.",
  },
  "tilt-card": {
    title: "TiltCard",
    description:
      "A 3D cursor-tracking card container driven by motion values and springs with a subtle physical press thud.",
  },
  "pop-copy-button": {
    title: "PopCopyButton",
    description:
      "A clipboard copy button that morphs Copy into Check with a rotational spring overshoot and subtle press squash.",
  },
  "wash-text": {
    title: "WashText",
    description:
      "Smooth diagonal color-wave text animation clipped directly to typography that glides across once and settles into crisp solid text.",
  },
  "squash-swap": {
    title: "SquashSwap",
    description:
      "An inline rotating-word pill that cycles through words with a bottom-anchored vertical squash-and-stretch transition and smooth spring width sizing.",
  },
  "dot-menu": {
    title: "DotMenu",
    description:
      "A vertical three-dot menu trigger whose dots physically drop into a column and stretch horizontally into rounded action pills.",
  },
  "wipe-menu": {
    title: "WipeMenu",
    description:
      "An editorial two-layer curtain drawer that drops from the top like a waterfall and sweeps full-screen horizontally in the selected item's color to reveal the new view.",
  },
  "blob-loader": {
    title: "BlobLoader",
    description:
      "A state-driven organic liquid blob preloader that continuously morphs while loading, pinches inward on completion, and explodes full-screen to reveal page content.",
  },
  "chase-text": {
    title: "ChaseText",
    description:
      "A staggered letter-by-letter text reveal with a traveling two-letter color highlight trail and a restrained physical pop that settles back to the base text color.",
  },
  "morph-stepper": {
    title: "MorphStepper",
    description:
      "A multi-step flow container with smooth ResizeObserver height transitions, three indicator styles, async validation hooks, and an optical blur-morph step transition.",
  },
  "reactive-dot-grid": {
    title: "ReactiveDotGrid",
    description:
      "A lightweight HTML5 canvas dot-matrix background whose dots subtly repel from the cursor with damped spring physics and automatic idle-sleep.",
  },
  "elastic-grid": {
    title: "ElasticGrid",
    description:
      "A lightweight HTML5 canvas line grid that bends radially around the cursor like a taut rubber mesh and rebounds smoothly back to crisp straight lines.",
  },
  "warp-grid": {
    title: "WarpGrid",
    description:
      "A lightweight HTML5 canvas line grid that physically bends, stretches, and bows with scroll velocity before springing smoothly back to flat straight lines.",
  },
  "morph-text": {
    title: "MorphText",
    description:
      "Smooth liquid-melt typography that morphs between words using an SVG alpha-threshold filter and inverse blur curves while keeping settled text razor-sharp.",
  },
  "velocity-text": {
    title: "VelocityText",
    description:
      "An infinite horizontal marquee that drifts calmly at rest, accelerates and skews smoothly with scroll velocity, and reverses direction when scrolling up.",
  },
  "peel-text": {
    title: "PeelText",
    description:
      "Deck-of-cards kinetic typography where each letter unfolds from behind its neighbor while shifting through accent colors and settling seamlessly into base text.",
  },
  "domino-text": {
    title: "DominoText",
    description:
      "3D kinetic typography where letters smoothly topple into the next font like falling dominos across cycling 2D directions with zero horizontal layout jitter.",
  },
  "scroll-portal": {
    title: "ScrollPortal",
    description:
      "A pinned scroll-driven media portal that expands seamlessly from an inset rounded frame to edge-to-edge full screen using GPU-composited clip-path and inverse zoom.",
  },
  "chroma-wall": {
    title: "ChromaWall",
    description:
      "Packed, infinitely drifting vertical columns of monochrome images that bloom into color on hover, softly dim surroundings, brake the column's drift, and cushion-squish neighboring tiles.",
  },
  "shift-card": {
    title: "ShiftCard",
    description:
      "A sticky scroll-driven split-reveal card that pins dead-center, glides smoothly left or right with subtle velocity-driven stretch and lean, reveals secondary content beside it, and unpins back to normal scroll.",
  },
  "depth-text": {
    title: "DepthText",
    description:
      "A sticky scroll-driven 3D rack-focus word sequence that cycles floating words along a vertical depth arc with subtle velocity squish and a tapered comet-tail progress bar.",
  },
  "scroll-ribbon": {
    title: "ScrollRibbon",
    description:
      "A scroll-driven variable-width calligraphy ribbon that draws itself naturally as you scroll past it, with flat-nib thickness modulation, velocity-driven nib pressure, and optional editorial overlay.",
  },
  "wave-out-button": {
    title: "WaveOutButton",
    description:
      "A sign-out button that compresses with motion blur into a staggered farewell text wave (default \"cya\"), holds briefly, and dissolves away cleanly before triggering sign-out.",
  },
  "invert-walls": {
    title: "InvertWalls",
    description:
      "A sticky scroll-driven reveal where two opposing walls sweep inward horizontally or vertically to invert the colors of whatever content sits inside them at 60fps with zero DOM duplication.",
  },
  "focal-stack": {
    title: "FocalStack",
    description:
      "An infinite vertical kinetic typography background with container-query scaling and a 60fps optical center blur band that keeps foreground content legible.",
  },
};

function readNormalized(filePath) {
  return fs.readFileSync(filePath, "utf8").replace(/\r\n/g, "\n");
}

function collectRegistryFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectRegistryFiles(fullPath));
    } else if (entry.isFile() && /\.(ts|tsx)$/.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results.sort();
}

function validateRegistryIsolation() {
  const files = collectRegistryFiles(REGISTRY_DIR);
  const violations = [];

  for (const filePath of files) {
    const content = readNormalized(filePath);
    const relative = path.relative(ROOT, filePath).replace(/\\/g, "/");
    for (const pattern of FORBIDDEN_IMPORT_PATTERNS) {
      if (pattern.test(content)) {
        violations.push(`${relative} matches forbidden import ${pattern}`);
      }
    }
  }

  if (violations.length > 0) {
    console.error("Registry isolation check failed:");
    for (const violation of violations) {
      console.error(`  - ${violation}`);
    }
    process.exit(1);
  }
}

function inferDependencies(content) {
  const deps = new Set();
  if (/from\s+["']motion\/react["']/.test(content)) {
    deps.add("motion");
  }
  if (/from\s+["']@\/lib\/utils["']/.test(content)) {
    deps.add("clsx");
    deps.add("tailwind-merge");
  }
  if (/from\s+["']lucide-react["']/.test(content)) {
    deps.add("lucide-react");
  }
  return Array.from(deps);
}

function resolveRegistryDependency(dep) {
  if (/^https?:\/\//.test(dep)) {
    return dep;
  }
  return `${SITE_URL}/r/${dep}.json`;
}

function rewriteRegistryAliases(content) {
  return content
    .replaceAll("@/registry/lib/", "@/lib/")
    .replaceAll("@/registry/components/", "@/components/ui/");
}

function inferRegistryDependencies(content) {
  const regDeps = new Set();
  if (/from\s+["']@\/registry\/lib\/springs["']/.test(content)) {
    regDeps.add("springs");
  }
  const componentImportRegex =
    /from\s+["']@\/registry\/components\/([^"']+)["']/g;
  for (const match of content.matchAll(componentImportRegex)) {
    if (match[1]) {
      regDeps.add(match[1]);
    }
  }
  return Array.from(regDeps).map(resolveRegistryDependency);
}

function validateGeneratedItem(item) {
  const errors = [];

  for (const file of item.files ?? []) {
    if (file.content.includes("@/registry/")) {
      errors.push(
        `${item.name} (${file.path}) still contains unrewritten "@/registry/" import`
      );
    }
  }

  for (const dep of item.registryDependencies ?? []) {
    if (!/^https?:\/\//.test(dep)) {
      errors.push(
        `${item.name} has bare non-URL registryDependency "${dep}"`
      );
    }
  }

  if (errors.length > 0) {
    console.error("Generated registry item validation failed:");
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }
}

function toRootRegistryItem(item) {
  return {
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    dependencies: item.dependencies,
    ...(item.registryDependencies && item.registryDependencies.length > 0
      ? { registryDependencies: item.registryDependencies }
      : {}),
    files: item.files.map(({ path: filePath, type, target }) => ({
      path: filePath,
      type,
      ...(target ? { target } : {}),
    })),
  };
}

function buildRegistryArtifacts() {
  validateRegistryIsolation();

  const publicFiles = new Map();
  const indexItems = [];
  const rootRegistryItems = [];

  const springsContent =
    rewriteRegistryAliases(readNormalized(LIB_SPRINGS_PATH).trimEnd()) + "\n";
  const springsItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: "springs",
    type: "registry:lib",
    title: "Springs",
    description:
      "Shared spring physics presets (snappy, playful, bouncy) for Squash UI.",
    dependencies: ["motion"],
    files: [
      {
        path: "src/registry/lib/springs.ts",
        type: "registry:lib",
        target: "lib/springs.ts",
        content: springsContent,
      },
    ],
  };

  validateGeneratedItem(springsItem);
  publicFiles.set("springs.json", `${JSON.stringify(springsItem, null, 2)}\n`);
  indexItems.push({
    name: springsItem.name,
    type: springsItem.type,
    title: springsItem.title,
    description: springsItem.description,
  });
  rootRegistryItems.push(toRootRegistryItem(springsItem));

  const componentFiles = fs
    .readdirSync(COMPONENTS_DIR)
    .filter((file) => file.endsWith(".tsx"))
    .sort();

  for (const fileName of componentFiles) {
    const slug = fileName.replace(/\.tsx$/, "");
    const meta = COMPONENT_METADATA[slug];

    if (!meta) {
      console.error(
        `Missing metadata in scripts/build-registry.mjs for component "${slug}".`
      );
      process.exit(1);
    }

    const fullPath = path.join(COMPONENTS_DIR, fileName);
    const rawContent = readNormalized(fullPath).trimEnd() + "\n";
    const dependencies = inferDependencies(rawContent);
    const registryDependencies = inferRegistryDependencies(rawContent);
    const emittedContent = rewriteRegistryAliases(rawContent);

    const item = {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: slug,
      type: "registry:ui",
      title: meta.title,
      description: meta.description,
      dependencies,
      ...(registryDependencies.length > 0 ? { registryDependencies } : {}),
      files: [
        {
          path: `src/registry/components/${fileName}`,
          type: "registry:ui",
          target: `components/ui/${fileName}`,
          content: emittedContent,
        },
      ],
    };

    validateGeneratedItem(item);
    publicFiles.set(`${slug}.json`, `${JSON.stringify(item, null, 2)}\n`);
    indexItems.push({
      name: item.name,
      type: item.type,
      title: item.title,
      description: item.description,
    });
    rootRegistryItems.push(toRootRegistryItem(item));
  }

  const registryIndex = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "squash-ui",
    homepage: SITE_URL,
    items: indexItems,
  };

  publicFiles.set(
    "registry.json",
    `${JSON.stringify(registryIndex, null, 2)}\n`
  );

  const rootRegistry = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "squash-ui",
    homepage: SITE_URL,
    items: rootRegistryItems,
  };

  const rootRegistryContent = `${JSON.stringify(rootRegistry, null, 2)}\n`;

  return { publicFiles, rootRegistryContent };
}

function main() {
  const isCheck = process.argv.includes("--check");
  const { publicFiles, rootRegistryContent } = buildRegistryArtifacts();

  if (isCheck) {
    const errors = [];

    if (!fs.existsSync(ROOT_REGISTRY_PATH)) {
      errors.push("Missing root registry file: registry.json");
    } else if (readNormalized(ROOT_REGISTRY_PATH) !== rootRegistryContent) {
      errors.push("Stale root registry file: registry.json");
    }

    if (!fs.existsSync(OUTPUT_DIR)) {
      errors.push('Missing registry output directory: "public/r"');
    } else {
      const existingFiles = new Set(
        fs.readdirSync(OUTPUT_DIR).filter((file) => file.endsWith(".json"))
      );

      for (const [fileName, expectedContent] of publicFiles.entries()) {
        const targetPath = path.join(OUTPUT_DIR, fileName);
        if (!fs.existsSync(targetPath)) {
          errors.push(`Missing registry file: public/r/${fileName}`);
          continue;
        }

        const actualContent = readNormalized(targetPath);
        if (actualContent !== expectedContent) {
          errors.push(`Stale registry file: public/r/${fileName}`);
        }
        existingFiles.delete(fileName);
      }

      for (const staleFile of existingFiles) {
        errors.push(`Unexpected stale registry file: public/r/${staleFile}`);
      }
    }

    if (errors.length > 0) {
      console.error("Registry check failed:");
      for (const err of errors) {
        console.error(`  - ${err}`);
      }
      console.error('Run "npm run build:registry" and commit the updated files.');
      process.exit(1);
    }

    console.log(
      `Registry check passed (registry.json + ${publicFiles.size} files verified in public/r/).`
    );
    return;
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  // Remove any stale JSON files no longer in the registry
  for (const existing of fs.readdirSync(OUTPUT_DIR)) {
    if (existing.endsWith(".json") && !publicFiles.has(existing)) {
      fs.unlinkSync(path.join(OUTPUT_DIR, existing));
    }
  }

  for (const [fileName, content] of publicFiles.entries()) {
    fs.writeFileSync(path.join(OUTPUT_DIR, fileName), content, "utf8");
  }

  fs.writeFileSync(ROOT_REGISTRY_PATH, rootRegistryContent, "utf8");

  console.log(
    `Built registry.json and ${publicFiles.size} registry files into public/r/.`
  );
}

main();

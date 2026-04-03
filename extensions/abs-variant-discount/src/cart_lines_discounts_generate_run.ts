export function cartLinesDiscountsGenerateRun(input) {
  const absPlasticTargets = [];

  // Collect all ABS Plastic cart line targets
  for (const line of input.cart.lines) {
    if (line.merchandise.__typename !== "ProductVariant") {
      continue;
    }

    const variantTitle = line.merchandise.title;

    if (variantTitle && variantTitle.toLowerCase().includes("abs plastic")) {
      absPlasticTargets.push({
        cartLine: {
          id: line.id
        }
      });
    }
  }

  // Only create ONE operation if we found any ABS Plastic lines
  if (absPlasticTargets.length > 0) {
    return {
      operations: [
        {
          productDiscountsAdd: {
            selectionStrategy: "FIRST",
            candidates: [
              {
                message: "1% off on ABS Plastic",
                targets: absPlasticTargets,  // ✅ all targets in one array
                value: {
                  percentage: {
                    value: "1"
                  }
                }
              }
            ]
          }
        }
      ]
    };
  }

  return { operations: [] };
}
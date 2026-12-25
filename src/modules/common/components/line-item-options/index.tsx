import T from "@modules/i18n/t"
import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"
import { hasVariantName } from "@lib/util/variant-name"

type LineItemOptionsProps = {
  variant: HttpTypes.StoreProductVariant | undefined
  "data-testid"?: string
  "data-value"?: HttpTypes.StoreProductVariant
}

const LineItemOptions = ({
  variant,
  "data-testid": dataTestid,
  "data-value": dataValue,
}: LineItemOptionsProps) => {
  if (!hasVariantName(variant?.title)) {
    return null
  }

  return (
    <Text
      data-testid={dataTestid}
      data-value={dataValue}
      className="inline-block txt-medium text-ui-fg-subtle w-full overflow-hidden text-ellipsis"
    >
      <T k="cart.variant" /> {variant?.title}
    </Text>
  )
}

export default LineItemOptions

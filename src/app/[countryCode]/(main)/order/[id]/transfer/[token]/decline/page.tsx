import { getT, setMarket } from "@lib/i18n/server"
import { declineTransferRequest } from "@lib/data/orders"
import { Heading, Text } from "@medusajs/ui"
import TransferImage from "@modules/order/components/transfer-image"

export default async function TransferPage({
  params,
}: {
  params: Promise<{ id: string; token: string; countryCode: string }>
}) {
  const { id, token, countryCode } = await params
  setMarket(countryCode)
  const t = getT()

  const { success, error } = await declineTransferRequest(id, token)

  return (
    <div className="flex flex-col gap-y-4 items-start w-2/5 mx-auto mt-10 mb-20">
      <TransferImage />
      <div className="flex flex-col gap-y-6">
        {success && (
          <>
            <Heading level="h1" className="text-xl text-zinc-900">
              {t("order.declinedTitle")}
            </Heading>
            <Text className="text-zinc-600">
              {t("order.transferDeclined", { id })}
            </Text>
          </>
        )}
        {!success && (
          <>
            <Text className="text-zinc-600">
              {t("order.declineFailed")}
            </Text>
            {error && (
              <Text className="text-red-500">{t("common.errorDetail", { fout: String(error) })}</Text>
            )}
          </>
        )}
      </div>
    </div>
  )
}

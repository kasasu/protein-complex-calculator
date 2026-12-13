import type { Locale } from "@/lib/i18n";
import { CONTACT_EMAIL, HAS_OPERATOR_INFO, LEGAL_NOTICE_URL, OPERATOR_NAME, hasDisclosureChannelFrom } from "@/lib/site";

/**
 * 利用規約・プライバシーポリシーの運営者欄。
 * 氏名そのものはサイトに掲載せず、特定商取引法11条ただし書に沿って
 * 「請求があれば遅滞なく開示する」旨と、販売ページ側の特商法表記への導線を示す。
 *
 * 表示できる情報が何も無い場合は null を返し、呼び出し側で見出しごと省けるようにする。
 * OPERATOR_NAME は屋号(ショップ名)を想定しているため「〜の名義で運営」と書く。
 * 「運営者: 〜」と氏名のように見せたうえで「氏名は請求により開示」と続けると矛盾するため。
 * 開示を請求する窓口(メールまたは特商法表記ページ)が無いときは、開示の約束自体を書かない。
 */
export default function OperatorInfo({ locale }: { locale: Locale }) {
  if (!HAS_OPERATOR_INFO) return null;
  const ja = locale === "ja";
  const hasChannel = hasDisclosureChannelFrom(CONTACT_EMAIL, LEGAL_NOTICE_URL);
  const intro = OPERATOR_NAME
    ? ja
      ? `本サイトおよびExcel版の販売は、「${OPERATOR_NAME}」の名義で個人が運営しています。`
      : `This site and the Excel edition are run by an individual trading as ${OPERATOR_NAME}.`
    : ja
      ? "本サイトは個人が運営しています。"
      : "This site is run by an individual.";
  const disclosure = ja
    ? "事業者の氏名・住所・電話番号は、ご請求があれば遅滞なく開示いたします。"
    : "The operator's name, address and phone number are disclosed without delay on request.";
  return (
    <>
      <p>
        {intro}
        {hasChannel ? (ja ? disclosure : ` ${disclosure}`) : null}
      </p>
      {CONTACT_EMAIL ? (
        <p>
          {ja ? "連絡先: " : "Contact: "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      ) : null}
      {LEGAL_NOTICE_URL ? (
        <p>
          {ja
            ? "特定商取引法に基づく表記、および開示のご請求はこちらから: "
            : "The statement under the Japanese Act on Specified Commercial Transactions, and the channel for such requests: "}
          <a href={LEGAL_NOTICE_URL} target="_blank" rel="noopener noreferrer">
            {LEGAL_NOTICE_URL}
          </a>
        </p>
      ) : null}
    </>
  );
}

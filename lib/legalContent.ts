export type LegalLocale = "vi" | "en" | "zh";

export type LegalBlock =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface LegalSection {
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDocument {
  eyebrow: string;
  heading: string;
  updated: string;
  intro: string[];
  sections: LegalSection[];
}

export const PRIVACY_POLICY_CONTENT: Record<LegalLocale, LegalDocument> = {
  "vi": {
    "eyebrow": "PHÁP LÝ & BẢO MẬT",
    "heading": "Chính Sách Bảo Mật",
    "updated": "Cập nhật lần cuối: 18/12/2026",
    "intro": [],
    "sections": [
      {
        "title": "1. Phạm vi áp dụng",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel tôn trọng quyền riêng tư của khách hàng và cam kết bảo vệ dữ liệu cá nhân theo quy định pháp luật Việt Nam."
          },
          {
            "type": "paragraph",
            "text": "Chính sách này quy định việc thu thập, sử dụng, lưu trữ, chia sẻ và bảo vệ dữ liệu cá nhân trong quá trình cung cấp dịch vụ lưu trú và các dịch vụ liên quan."
          },
          {
            "type": "paragraph",
            "text": "Chính sách áp dụng đối với:"
          },
          {
            "type": "bullets",
            "items": [
              "Người truy cập website sohoresidencehotel.vn.",
              "Khách hàng liên hệ, tìm hiểu hoặc đặt phòng.",
              "Khách lưu trú và khách đến thăm.",
              "Cá nhân thực hiện giao dịch hoặc sử dụng dịch vụ của SOHO Residence & Hotel."
            ]
          }
        ]
      },
      {
        "title": "2. Thông tin cá nhân được thu thập",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Tùy thuộc vào mục đích sử dụng dịch vụ và yêu cầu pháp luật, chúng tôi có thể thu thập các thông tin sau:"
          }
        ]
      },
      {
        "title": "2.1. Thông tin nhận dạng cá nhân",
        "blocks": [
          {
            "type": "bullets",
            "items": [
              "Họ và tên.",
              "Ngày tháng năm sinh.",
              "Giới tính.",
              "Quốc tịch.",
              "Địa chỉ cư trú.",
              "Số điện thoại và địa chỉ email.",
              "Thông tin tài khoản trên các ứng dụng liên lạc."
            ]
          }
        ]
      },
      {
        "title": "2.2. Thông tin giấy tờ tùy thân và lưu trú",
        "blocks": [
          {
            "type": "bullets",
            "items": [
              "Căn cước công dân, thẻ căn cước hoặc hộ chiếu.",
              "Hình ảnh giấy tờ tùy thân.",
              "Thị thực, dấu nhập cảnh và giấy tờ chứng minh quyền lưu trú hợp pháp tại Việt Nam.",
              "Thời hạn được phép lưu trú tại Việt Nam.",
              "Thông tin cần thiết để thực hiện khai báo lưu trú theo quy định pháp luật."
            ]
          }
        ]
      },
      {
        "title": "2.3. Thông tin đặt phòng và giao dịch",
        "blocks": [
          {
            "type": "bullets",
            "items": [
              "Mã đặt phòng.",
              "Ngày nhận phòng và trả phòng.",
              "Loại phòng và số lượng khách lưu trú.",
              "Giá trị đặt phòng và thông tin thanh toán.",
              "Chứng từ chuyển khoản và thông tin hoàn tiền.",
              "Lịch sử sử dụng dịch vụ.",
              "Các yêu cầu đặc biệt của khách hàng."
            ]
          }
        ]
      },
      {
        "title": "2.4. Thông tin kỹ thuật",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Khi truy cập website, một số thông tin kỹ thuật có thể được thu thập, bao gồm địa chỉ IP, loại thiết bị, trình duyệt, ngôn ngữ, thời gian truy cập, cookie và dữ liệu tương tác với website."
          }
        ]
      },
      {
        "title": "2.5. Dữ liệu hình ảnh",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Hình ảnh được ghi nhận thông qua hệ thống camera giám sát tại các khu vực được quy định tại Mục 10 của Chính sách này."
          }
        ]
      },
      {
        "title": "3. Phương thức thu thập thông tin",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Thông tin cá nhân có thể được thu thập thông qua:"
          },
          {
            "type": "bullets",
            "items": [
              "Website chính thức của SOHO Residence & Hotel.",
              "Các nền tảng đặt phòng trực tuyến và đối tác đặt phòng.",
              "Email, điện thoại, WhatsApp, WeChat, KakaoTalk, Zalo và các phương thức liên lạc khác.",
              "Quá trình xác minh danh tính, nhận phòng và đăng ký lưu trú.",
              "Quá trình thanh toán và sử dụng dịch vụ.",
              "Hệ thống camera giám sát.",
              "Hệ thống kỹ thuật và công cụ quản lý website."
            ]
          },
          {
            "type": "paragraph",
            "text": "Khách hàng có trách nhiệm cung cấp thông tin chính xác, đầy đủ và cập nhật khi có thay đổi."
          },
          {
            "type": "paragraph",
            "text": "Trường hợp khách hàng cung cấp dữ liệu cá nhân của người khác, khách hàng phải có quyền hoặc căn cứ hợp pháp để cung cấp những thông tin đó."
          }
        ]
      },
      {
        "title": "4. Mục đích xử lý dữ liệu cá nhân",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Chúng tôi xử lý dữ liệu cá nhân nhằm các mục đích sau:"
          },
          {
            "type": "bullets",
            "items": [
              "Tiếp nhận, xác nhận và quản lý đặt phòng.",
              "Xác minh danh tính của khách lưu trú và khách đến thăm.",
              "Kiểm tra điều kiện lưu trú hợp pháp tại Việt Nam.",
              "Thực hiện khai báo lưu trú với cơ quan nhà nước có thẩm quyền.",
              "Cung cấp dịch vụ lưu trú và hỗ trợ khách hàng.",
              "Xử lý thanh toán, hoàn tiền, hóa đơn và chứng từ kế toán.",
              "Bảo đảm an ninh, trật tự, an toàn và bảo vệ tài sản.",
              "Phòng ngừa, phát hiện và xử lý hành vi gian lận hoặc vi phạm pháp luật.",
              "Giải quyết khiếu nại, tranh chấp và bảo vệ quyền, lợi ích hợp pháp của các bên.",
              "Quản lý, duy trì và cải thiện chất lượng dịch vụ, hệ thống đặt phòng và website.",
              "Thực hiện các nghĩa vụ khác theo quy định pháp luật."
            ]
          },
          {
            "type": "paragraph",
            "text": "Việc sử dụng dữ liệu cá nhân cho mục đích quảng cáo, tiếp thị hoặc gửi thông tin khuyến mãi được thực hiện trên cơ sở sự đồng ý của khách hàng theo quy định pháp luật."
          }
        ]
      },
      {
        "title": "5. Căn cứ xử lý dữ liệu cá nhân",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Việc xử lý dữ liệu cá nhân được thực hiện trên các căn cứ phù hợp với quy định pháp luật, bao gồm sự đồng ý của chủ thể dữ liệu, việc thực hiện nghĩa vụ theo hợp đồng, thực hiện nghĩa vụ pháp lý và các trường hợp khác được pháp luật cho phép."
          },
          {
            "type": "paragraph",
            "text": "Đối với những thông tin bắt buộc phải cung cấp để xác minh danh tính, đăng ký lưu trú hoặc thực hiện nghĩa vụ pháp lý, việc từ chối cung cấp thông tin có thể dẫn đến việc chúng tôi không thể xác nhận đặt phòng, thực hiện thủ tục nhận phòng hoặc tiếp tục cung cấp dịch vụ."
          },
          {
            "type": "paragraph",
            "text": "Việc đặt phòng hoặc sử dụng dịch vụ không mặc nhiên được coi là sự đồng ý đối với mọi mục đích xử lý dữ liệu cá nhân."
          }
        ]
      },
      {
        "title": "6. Chia sẻ dữ liệu cá nhân với bên thứ ba",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel không bán hoặc trao đổi dữ liệu cá nhân của khách hàng nhằm mục đích thương mại."
          },
          {
            "type": "paragraph",
            "text": "Dữ liệu cá nhân có thể được cung cấp hoặc chia sẻ trong phạm vi cần thiết với:"
          },
          {
            "type": "bullets",
            "items": [
              "Cơ quan công an, cơ quan quản lý xuất nhập cảnh và cơ quan nhà nước có thẩm quyền.",
              "Cơ quan thuế và các đơn vị thực hiện nghiệp vụ kế toán theo quy định pháp luật.",
              "Các nền tảng đặt phòng trực tuyến và đối tác liên quan đến giao dịch đặt phòng.",
              "Ngân hàng và đơn vị cung cấp dịch vụ thanh toán.",
              "Ban quản lý tòa nhà trong phạm vi cần thiết để bảo đảm an ninh, an toàn và quản lý ra vào.",
              "Đơn vị cung cấp phần mềm quản lý, lưu trữ dữ liệu, công nghệ thông tin và dịch vụ liên lạc.",
              "Đơn vị tư vấn pháp lý hoặc các bên có liên quan khi cần giải quyết tranh chấp và bảo vệ quyền, lợi ích hợp pháp."
            ]
          },
          {
            "type": "paragraph",
            "text": "Việc chia sẻ dữ liệu được giới hạn theo mục đích xử lý và căn cứ pháp luật tương ứng."
          }
        ]
      },
      {
        "title": "7. Xử lý dữ liệu cá nhân xuyên biên giới",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Trong quá trình cung cấp dịch vụ, chúng tôi có thể sử dụng các nền tảng đặt phòng, ứng dụng liên lạc, hệ thống lưu trữ và dịch vụ công nghệ do các đơn vị trong hoặc ngoài Việt Nam cung cấp."
          },
          {
            "type": "paragraph",
            "text": "Do đó, dữ liệu cá nhân có thể được lưu trữ, truy cập hoặc xử lý tại các quốc gia và vùng lãnh thổ khác ngoài Việt Nam."
          },
          {
            "type": "paragraph",
            "text": "Việc chuyển dữ liệu cá nhân xuyên biên giới, nếu phát sinh, được thực hiện theo các yêu cầu của pháp luật Việt Nam về bảo vệ dữ liệu cá nhân."
          }
        ]
      },
      {
        "title": "8. Bảo mật và thời hạn lưu trữ dữ liệu",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel áp dụng các biện pháp kỹ thuật và quản lý phù hợp nhằm hạn chế nguy cơ truy cập trái phép, mất mát, tiết lộ, thay đổi hoặc sử dụng dữ liệu cá nhân sai mục đích."
          },
          {
            "type": "paragraph",
            "text": "Quyền truy cập dữ liệu cá nhân được giới hạn cho những cá nhân và đơn vị có trách nhiệm liên quan đến mục đích xử lý dữ liệu."
          },
          {
            "type": "paragraph",
            "text": "Dữ liệu cá nhân được lưu trữ trong thời gian cần thiết để:"
          },
          {
            "type": "bullets",
            "items": [
              "Thực hiện và hoàn tất dịch vụ.",
              "Đáp ứng nghĩa vụ khai báo lưu trú, kế toán, thuế và các nghĩa vụ pháp lý khác.",
              "Bảo đảm an ninh, an toàn và phòng ngừa gian lận.",
              "Giải quyết khiếu nại, tranh chấp và bảo vệ quyền, lợi ích hợp pháp."
            ]
          },
          {
            "type": "paragraph",
            "text": "Khi không còn căn cứ hoặc mục đích lưu trữ hợp pháp, dữ liệu sẽ được xóa, hủy hoặc xử lý theo quy định pháp luật."
          },
          {
            "type": "paragraph",
            "text": "Mặc dù chúng tôi thực hiện các biện pháp bảo mật phù hợp, không có phương thức truyền tải hoặc lưu trữ dữ liệu điện tử nào có thể bảo đảm an toàn tuyệt đối."
          },
          {
            "type": "paragraph",
            "text": "Trường hợp xảy ra sự cố liên quan đến dữ liệu cá nhân, chúng tôi sẽ thực hiện các biện pháp xử lý, khắc phục và thông báo theo quy định pháp luật."
          }
        ]
      },
      {
        "title": "9. Bảo mật thông tin thanh toán",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel không trực tiếp thu thập thông tin thẻ tín dụng hoặc thẻ ghi nợ để xử lý thanh toán."
          },
          {
            "type": "paragraph",
            "text": "Đối với các giao dịch được thực hiện thông qua ngân hàng, nền tảng đặt phòng hoặc đơn vị cung cấp dịch vụ thanh toán, việc xử lý thông tin thanh toán còn chịu sự điều chỉnh của chính sách bảo mật của đơn vị tương ứng."
          },
          {
            "type": "paragraph",
            "text": "Khách hàng không nên gửi mật khẩu ngân hàng, mã OTP, mã bảo mật thẻ hoặc thông tin xác thực giao dịch qua bất kỳ kênh liên lạc nào của SOHO Residence & Hotel."
          }
        ]
      },
      {
        "title": "10. Hệ thống camera giám sát",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Hệ thống camera giám sát được bố trí tại các khu vực sau:"
          },
          {
            "type": "bullets",
            "items": [
              "Sảnh tòa nhà.",
              "Thang máy.",
              "Hành lang.",
              "Phòng lưu giữ hành lý."
            ]
          },
          {
            "type": "paragraph",
            "text": "Hệ thống camera được sử dụng nhằm bảo đảm an ninh, an toàn, kiểm soát ra vào, bảo vệ tài sản, phòng ngừa vi phạm và hỗ trợ xác minh, xử lý các sự cố phát sinh."
          },
          {
            "type": "paragraph",
            "text": "Tùy theo khu vực, hệ thống camera giám sát thuộc quyền quản lý của SOHO Residence & Hotel hoặc Ban quản lý tòa nhà."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel không lắp đặt camera giám sát bên trong bất kỳ căn hộ lưu trú nào của khách hàng."
          },
          {
            "type": "paragraph",
            "text": "Dữ liệu hình ảnh từ camera giám sát được quản lý, lưu trữ và sử dụng trong phạm vi cần thiết cho các mục đích nêu trên, giải quyết tranh chấp hoặc cung cấp cho cơ quan nhà nước có thẩm quyền theo quy định pháp luật."
          },
          {
            "type": "paragraph",
            "text": "Việc truy cập, sử dụng và chia sẻ dữ liệu hình ảnh phải có mục đích và căn cứ hợp pháp, bảo đảm quyền riêng tư của các cá nhân có liên quan."
          }
        ]
      },
      {
        "title": "11. Bảo vệ dữ liệu cá nhân của trẻ em",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Thông tin cá nhân của trẻ em có thể được thu thập trong phạm vi cần thiết để xác định số lượng khách lưu trú, thực hiện thủ tục đăng ký lưu trú, bảo đảm an toàn và thực hiện nghĩa vụ pháp lý."
          },
          {
            "type": "paragraph",
            "text": "Việc xử lý dữ liệu cá nhân của trẻ em được thực hiện phù hợp với quy định pháp luật, bao gồm các yêu cầu về sự đồng ý của trẻ em, cha mẹ hoặc người giám hộ hợp pháp trong những trường hợp pháp luật yêu cầu."
          }
        ]
      },
      {
        "title": "12. Cookie và công nghệ theo dõi website",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Website sohoresidencehotel.vn có thể sử dụng cookie và các công nghệ tương tự nhằm:"
          },
          {
            "type": "bullets",
            "items": [
              "Duy trì các chức năng cần thiết của website.",
              "Ghi nhớ tùy chọn ngôn ngữ và thiết lập của người dùng.",
              "Hỗ trợ quá trình tìm kiếm và đặt phòng.",
              "Phân tích hiệu suất và cải thiện trải nghiệm người dùng.",
              "Bảo đảm an toàn và bảo mật hệ thống."
            ]
          },
          {
            "type": "paragraph",
            "text": "Đối với cookie không thiết yếu cần có sự đồng ý của người dùng, việc sử dụng được thực hiện theo cơ chế đồng ý phù hợp với quy định pháp luật."
          },
          {
            "type": "paragraph",
            "text": "Người dùng có thể quản lý hoặc vô hiệu hóa cookie thông qua cài đặt trình duyệt hoặc công cụ quản lý cookie trên website, nếu có."
          },
          {
            "type": "paragraph",
            "text": "Việc vô hiệu hóa một số cookie cần thiết có thể ảnh hưởng đến khả năng sử dụng các chức năng của website."
          }
        ]
      },
      {
        "title": "13. Quyền của chủ thể dữ liệu cá nhân",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Theo quy định pháp luật Việt Nam, chủ thể dữ liệu cá nhân có các quyền tương ứng, bao gồm:"
          },
          {
            "type": "bullets",
            "items": [
              "Quyền được biết về hoạt động xử lý dữ liệu cá nhân.",
              "Quyền đồng ý và rút lại sự đồng ý.",
              "Quyền truy cập, xem và yêu cầu chỉnh sửa dữ liệu cá nhân.",
              "Quyền yêu cầu cung cấp dữ liệu cá nhân.",
              "Quyền yêu cầu xóa dữ liệu cá nhân.",
              "Quyền yêu cầu hạn chế hoặc phản đối việc xử lý dữ liệu cá nhân.",
              "Quyền khiếu nại, tố cáo, khởi kiện và yêu cầu bồi thường thiệt hại theo quy định pháp luật.",
              "Các quyền khác được pháp luật công nhận."
            ]
          },
          {
            "type": "paragraph",
            "text": "Khách hàng có thể liên hệ với SOHO Residence & Hotel để thực hiện các quyền nêu trên."
          },
          {
            "type": "paragraph",
            "text": "Chúng tôi có thể yêu cầu xác minh danh tính trước khi xử lý yêu cầu nhằm bảo vệ dữ liệu cá nhân khỏi việc truy cập hoặc thay đổi trái phép."
          },
          {
            "type": "paragraph",
            "text": "Việc rút lại sự đồng ý hoặc yêu cầu xóa dữ liệu không làm ảnh hưởng đến tính hợp pháp của hoạt động xử lý đã được thực hiện trước đó và không loại trừ nghĩa vụ lưu trữ, xử lý dữ liệu theo quy định pháp luật."
          }
        ]
      },
      {
        "title": "14. Liên kết và dịch vụ của bên thứ ba",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Website của SOHO Residence & Hotel có thể chứa liên kết đến website, ứng dụng hoặc dịch vụ do bên thứ ba vận hành."
          },
          {
            "type": "paragraph",
            "text": "Các bên thứ ba có thể áp dụng chính sách bảo mật riêng đối với hoạt động xử lý dữ liệu thuộc phạm vi quản lý của họ."
          },
          {
            "type": "paragraph",
            "text": "Khách hàng nên tham khảo chính sách bảo mật của các đơn vị tương ứng trước khi cung cấp thông tin cá nhân."
          }
        ]
      },
      {
        "title": "15. Luật áp dụng và cập nhật chính sách",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Chính sách bảo mật này được điều chỉnh và giải thích theo pháp luật Việt Nam."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel có thể cập nhật chính sách để phù hợp với hoạt động kinh doanh, hệ thống công nghệ và quy định pháp luật hiện hành."
          },
          {
            "type": "paragraph",
            "text": "Phiên bản mới nhất được công bố trên website chính thức sohoresidencehotel.vn."
          },
          {
            "type": "paragraph",
            "text": "Trường hợp thay đổi mục đích hoặc phạm vi xử lý dữ liệu cá nhân mà pháp luật yêu cầu phải thông báo hoặc lấy lại sự đồng ý, chúng tôi sẽ thực hiện theo quy định tương ứng."
          }
        ]
      },
      {
        "title": "16. Thông tin liên hệ",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Mọi câu hỏi, yêu cầu hoặc khiếu nại liên quan đến việc bảo vệ dữ liệu cá nhân, vui lòng liên hệ:"
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel"
          },
          {
            "type": "bullets",
            "items": [
              "Địa chỉ: 100 Cô Giang, TP. Hồ Chí Minh, Việt Nam.",
              "Website: https://sohoresidencehotel.vn",
              "Email: booking@sohoresidencehotel.vn",
              "Hotline / WhatsApp / Zalo: +84 91 771 9966",
              "WeChat / KakaoTalk: sohoresidencehotel"
            ]
          }
        ]
      }
    ]
  },
  "en": {
    "eyebrow": "LEGAL & PRIVACY",
    "heading": "Privacy Policy",
    "updated": "Last updated: 18 December 2026",
    "intro": [],
    "sections": [
      {
        "title": "1. Scope",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel respects our guests' privacy and is committed to protecting personal data in accordance with Vietnamese law."
          },
          {
            "type": "paragraph",
            "text": "This Policy governs the collection, use, retention, sharing and protection of personal data in the course of providing accommodation and related services."
          },
          {
            "type": "paragraph",
            "text": "This Policy applies to:"
          },
          {
            "type": "bullets",
            "items": [
              "Visitors to the website sohoresidencehotel.vn.",
              "Customers who contact us, make inquiries or book accommodation.",
              "Guests and visitors to the property.",
              "Individuals who conduct transactions or use the services of SOHO Residence & Hotel."
            ]
          }
        ]
      },
      {
        "title": "2. Personal data collected",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Depending on the purpose of the service and legal requirements, we may collect the following information:"
          }
        ]
      },
      {
        "title": "2.1. Personal identification information",
        "blocks": [
          {
            "type": "bullets",
            "items": [
              "Full name.",
              "Date of birth.",
              "Gender.",
              "Nationality.",
              "Residential address.",
              "Telephone number and email address.",
              "Account information on messaging applications."
            ]
          }
        ]
      },
      {
        "title": "2.2. Identity and stay documents",
        "blocks": [
          {
            "type": "bullets",
            "items": [
              "Citizen identity card, identity card or passport.",
              "Images of identity documents.",
              "Visa, entry stamp and documents establishing the right to stay legally in Vietnam.",
              "Permitted period of stay in Vietnam.",
              "Information necessary to register stays as required by law."
            ]
          }
        ]
      },
      {
        "title": "2.3. Reservation and transaction information",
        "blocks": [
          {
            "type": "bullets",
            "items": [
              "Booking ID.",
              "Check-in and check-out dates.",
              "Apartment category and number of staying guests.",
              "Booking value and payment information.",
              "Bank transfer receipts and refund information.",
              "Service usage history.",
              "Special requests made by guests."
            ]
          }
        ]
      },
      {
        "title": "2.4. Technical information",
        "blocks": [
          {
            "type": "paragraph",
            "text": "When you visit our website, certain technical information may be collected, including IP address, device type, browser, language, access time, cookies and website interaction data."
          }
        ]
      },
      {
        "title": "2.5. Image data",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Images are recorded by CCTV systems in the areas specified in Section 10 of this Policy."
          }
        ]
      },
      {
        "title": "3. Methods of collecting information",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Personal data may be collected through:"
          },
          {
            "type": "bullets",
            "items": [
              "The official website of SOHO Residence & Hotel.",
              "Online booking platforms and booking partners.",
              "Email, telephone, WhatsApp, WeChat, KakaoTalk, Zalo and other communication channels.",
              "Identity verification, check-in and guest registration procedures.",
              "Payment and use of services.",
              "CCTV systems.",
              "Technical systems and website management tools."
            ]
          },
          {
            "type": "paragraph",
            "text": "Customers are responsible for providing accurate, complete information and updating it when changes occur."
          },
          {
            "type": "paragraph",
            "text": "Where customers provide personal data relating to another person, they must have the right or a lawful basis to provide that information."
          }
        ]
      },
      {
        "title": "4. Purposes of personal data processing",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We process personal data for the following purposes:"
          },
          {
            "type": "bullets",
            "items": [
              "Receiving, confirming and managing reservations.",
              "Verifying the identities of guests and visitors.",
              "Verifying eligibility to stay legally in Vietnam.",
              "Registering stays with competent state authorities.",
              "Providing accommodation services and customer support.",
              "Processing payments, refunds, invoices and accounting documents.",
              "Maintaining security, public order and safety, and protecting property.",
              "Preventing, detecting and addressing fraud or violations of the law.",
              "Resolving complaints and disputes and protecting the lawful rights and interests of the parties.",
              "Managing, maintaining and improving service quality, booking systems and the website.",
              "Fulfilling other obligations prescribed by law."
            ]
          },
          {
            "type": "paragraph",
            "text": "The use of personal data for advertising, marketing or sending promotional information is based on the customer's consent in accordance with applicable law."
          }
        ]
      },
      {
        "title": "5. Legal bases for personal data processing",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Personal data is processed on bases permitted by law, including the data subject's consent, performance of contractual obligations, compliance with legal obligations and other circumstances permitted by law."
          },
          {
            "type": "paragraph",
            "text": "Where information must be provided for identity verification, guest registration or compliance with legal obligations, refusal to provide that information may prevent us from confirming a reservation, completing check-in or continuing to provide services."
          },
          {
            "type": "paragraph",
            "text": "Making a reservation or using our services does not automatically constitute consent to all purposes of personal data processing."
          }
        ]
      },
      {
        "title": "6. Sharing personal data with third parties",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel does not sell or trade customers' personal data for commercial purposes."
          },
          {
            "type": "paragraph",
            "text": "Personal data may be disclosed or shared to the extent necessary with:"
          },
          {
            "type": "bullets",
            "items": [
              "Police, immigration authorities and other competent state authorities.",
              "Tax authorities and accounting service providers in accordance with applicable law.",
              "Online booking platforms and partners involved in the reservation transaction.",
              "Banks and payment service providers.",
              "Building Management, to the extent necessary for security, safety and access control.",
              "Providers of management software, data storage, information technology and communication services.",
              "Legal advisers or other relevant parties where necessary to resolve disputes and protect lawful rights and interests."
            ]
          },
          {
            "type": "paragraph",
            "text": "Data sharing is limited to the relevant processing purposes and lawful bases."
          }
        ]
      },
      {
        "title": "7. Cross-border processing of personal data",
        "blocks": [
          {
            "type": "paragraph",
            "text": "In providing our services, we may use booking platforms, communication applications, storage systems and technology services provided by entities within or outside Vietnam."
          },
          {
            "type": "paragraph",
            "text": "Consequently, personal data may be stored, accessed or processed in countries and territories other than Vietnam."
          },
          {
            "type": "paragraph",
            "text": "Any cross-border transfer of personal data is carried out in accordance with Vietnamese legal requirements on personal data protection."
          }
        ]
      },
      {
        "title": "8. Data security and retention",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel implements appropriate technical and organizational measures to reduce the risk of unauthorized access, loss, disclosure, alteration or misuse of personal data."
          },
          {
            "type": "paragraph",
            "text": "Access to personal data is limited to individuals and entities with responsibilities relevant to the processing purpose."
          },
          {
            "type": "paragraph",
            "text": "Personal data is retained for as long as necessary to:"
          },
          {
            "type": "bullets",
            "items": [
              "Deliver and complete services.",
              "Fulfil guest registration, accounting, tax and other legal obligations.",
              "Maintain security and safety and prevent fraud.",
              "Resolve complaints and disputes and protect lawful rights and interests."
            ]
          },
          {
            "type": "paragraph",
            "text": "When there is no longer a lawful basis or purpose for retention, data will be deleted, destroyed or otherwise handled in accordance with applicable law."
          },
          {
            "type": "paragraph",
            "text": "Although we implement appropriate security measures, no method of electronic data transmission or storage can guarantee absolute security."
          },
          {
            "type": "paragraph",
            "text": "In the event of a personal data incident, we will take appropriate response and remedial measures and make notifications as required by law."
          }
        ]
      },
      {
        "title": "9. Payment information security",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel does not directly collect credit or debit card information to process payments."
          },
          {
            "type": "paragraph",
            "text": "For transactions conducted through banks, booking platforms or payment service providers, the processing of payment information is also subject to the relevant provider's privacy policy."
          },
          {
            "type": "paragraph",
            "text": "Customers should not send banking passwords, one-time passwords (OTPs), card security codes or transaction authentication details through any SOHO Residence & Hotel communication channel."
          }
        ]
      },
      {
        "title": "10. CCTV surveillance",
        "blocks": [
          {
            "type": "paragraph",
            "text": "CCTV cameras are installed in the following areas:"
          },
          {
            "type": "bullets",
            "items": [
              "Building lobby.",
              "Elevators.",
              "Corridors.",
              "Luggage storage room."
            ]
          },
          {
            "type": "paragraph",
            "text": "CCTV is used to maintain security and safety, control access, protect property, prevent violations and support the verification and handling of incidents."
          },
          {
            "type": "paragraph",
            "text": "Depending on the area, the CCTV systems are managed by SOHO Residence & Hotel or Building Management."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel does not install CCTV cameras inside any guest accommodation apartment."
          },
          {
            "type": "paragraph",
            "text": "CCTV footage is managed, retained and used to the extent necessary for the purposes described above, the resolution of disputes or disclosure to competent state authorities in accordance with applicable law."
          },
          {
            "type": "paragraph",
            "text": "Access to, use and sharing of CCTV footage must have a lawful purpose and basis and respect the privacy of the individuals concerned."
          }
        ]
      },
      {
        "title": "11. Protection of children's personal data",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Children's personal data may be collected to the extent necessary to determine guest occupancy, complete guest registration, ensure safety and fulfil legal obligations."
          },
          {
            "type": "paragraph",
            "text": "Children's personal data is processed in accordance with applicable law, including requirements for consent from children, parents or legal guardians where required by law."
          }
        ]
      },
      {
        "title": "12. Cookies and website tracking technologies",
        "blocks": [
          {
            "type": "paragraph",
            "text": "The website sohoresidencehotel.vn may use cookies and similar technologies to:"
          },
          {
            "type": "bullets",
            "items": [
              "Maintain essential website functions.",
              "Remember users' language preferences and settings.",
              "Support searching and booking.",
              "Analyse performance and improve the user experience.",
              "Maintain system safety and security."
            ]
          },
          {
            "type": "paragraph",
            "text": "Non-essential cookies that require user consent are used subject to a consent mechanism that complies with applicable law."
          },
          {
            "type": "paragraph",
            "text": "Users may manage or disable cookies through their browser settings or the website's cookie management tool, if available."
          },
          {
            "type": "paragraph",
            "text": "Disabling certain essential cookies may affect the ability to use website functions."
          }
        ]
      },
      {
        "title": "13. Rights of personal data subjects",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Under Vietnamese law, personal data subjects have applicable rights, including:"
          },
          {
            "type": "bullets",
            "items": [
              "The right to be informed about personal data processing.",
              "The right to give and withdraw consent.",
              "The right to access, view and request correction of personal data.",
              "The right to request provision of personal data.",
              "The right to request deletion of personal data.",
              "The right to request restriction of or object to personal data processing.",
              "The right to lodge complaints, report violations, initiate legal proceedings and seek compensation in accordance with applicable law.",
              "Other rights recognized by law."
            ]
          },
          {
            "type": "paragraph",
            "text": "Customers may contact SOHO Residence & Hotel to exercise these rights."
          },
          {
            "type": "paragraph",
            "text": "We may require identity verification before processing requests to protect personal data from unauthorized access or alteration."
          },
          {
            "type": "paragraph",
            "text": "Withdrawal of consent or a request to delete data does not affect the lawfulness of processing previously carried out or remove legal obligations to retain or process data."
          }
        ]
      },
      {
        "title": "14. Third-party links and services",
        "blocks": [
          {
            "type": "paragraph",
            "text": "The SOHO Residence & Hotel website may contain links to websites, applications or services operated by third parties."
          },
          {
            "type": "paragraph",
            "text": "Third parties may have their own privacy policies governing data processing within their respective control."
          },
          {
            "type": "paragraph",
            "text": "Customers should consult the relevant providers' privacy policies before providing personal information."
          }
        ]
      },
      {
        "title": "15. Governing law and policy updates",
        "blocks": [
          {
            "type": "paragraph",
            "text": "This Privacy Policy is governed by and construed in accordance with the laws of Vietnam."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel may update this Policy to reflect its business operations, technology systems and applicable law."
          },
          {
            "type": "paragraph",
            "text": "The latest version is published on our official website, sohoresidencehotel.vn."
          },
          {
            "type": "paragraph",
            "text": "Where changes to the purposes or scope of personal data processing require notification or renewed consent by law, we will comply with the applicable requirements."
          }
        ]
      },
      {
        "title": "16. Contact information",
        "blocks": [
          {
            "type": "paragraph",
            "text": "For questions, requests or complaints concerning personal data protection, please contact:"
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel"
          },
          {
            "type": "bullets",
            "items": [
              "Address: 100 Cô Giang, Ho Chi Minh City, Vietnam.",
              "Website: https://sohoresidencehotel.vn",
              "Email: booking@sohoresidencehotel.vn",
              "Hotline / WhatsApp / Zalo: +84 91 771 9966",
              "WeChat / KakaoTalk: sohoresidencehotel"
            ]
          }
        ]
      }
    ]
  },
  "zh": {
    "eyebrow": "法律与隐私",
    "heading": "隐私政策",
    "updated": "最后更新：2026年12月18日",
    "intro": [],
    "sections": [
      {
        "title": "1. 适用范围",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel 尊重客户的隐私，并致力于依照越南法律保护个人数据。"
          },
          {
            "type": "paragraph",
            "text": "本政策规定在提供住宿及相关服务过程中个人数据的收集、使用、保存、共享及保护事宜。"
          },
          {
            "type": "paragraph",
            "text": "本政策适用于："
          },
          {
            "type": "bullets",
            "items": [
              "网站 sohoresidencehotel.vn 的访问者。",
              "联系我们、咨询或预订住宿的客户。",
              "入住客人及访客。",
              "进行交易或使用 SOHO Residence & Hotel 服务的个人。"
            ]
          }
        ]
      },
      {
        "title": "2. 收集的个人数据",
        "blocks": [
          {
            "type": "paragraph",
            "text": "根据服务使用目的及法律要求，我们可能收集以下信息："
          }
        ]
      },
      {
        "title": "2.1. 个人身份信息",
        "blocks": [
          {
            "type": "bullets",
            "items": [
              "姓名。",
              "出生日期。",
              "性别。",
              "国籍。",
              "居住地址。",
              "电话号码及电子邮箱地址。",
              "通讯应用程序上的账户信息。"
            ]
          }
        ]
      },
      {
        "title": "2.2. 身份及住宿证明文件信息",
        "blocks": [
          {
            "type": "bullets",
            "items": [
              "公民身份证、身份证或护照。",
              "身份证明文件的影像。",
              "签证、入境章及证明在越南合法停留资格的文件。",
              "在越南获准停留的期限。",
              "依法办理住宿登记申报所需的信息。"
            ]
          }
        ]
      },
      {
        "title": "2.3. 预订及交易信息",
        "blocks": [
          {
            "type": "bullets",
            "items": [
              "预订编号。",
              "入住及退房日期。",
              "公寓房型及入住人数。",
              "预订金额及付款信息。",
              "转账凭证及退款信息。",
              "服务使用记录。",
              "客户提出的特殊要求。"
            ]
          }
        ]
      },
      {
        "title": "2.4. 技术信息",
        "blocks": [
          {
            "type": "paragraph",
            "text": "访问网站时，可能会收集某些技术信息，包括 IP 地址、设备类型、浏览器、语言、访问时间、Cookie 及网站交互数据。"
          }
        ]
      },
      {
        "title": "2.5. 图像数据",
        "blocks": [
          {
            "type": "paragraph",
            "text": "通过本政策第 10 条所列区域的监控摄像系统记录的图像。"
          }
        ]
      },
      {
        "title": "3. 信息收集方式",
        "blocks": [
          {
            "type": "paragraph",
            "text": "个人数据可能通过以下途径收集："
          },
          {
            "type": "bullets",
            "items": [
              "SOHO Residence & Hotel 官方网站。",
              "在线预订平台及预订合作伙伴。",
              "电子邮件、电话、WhatsApp、微信（WeChat）、KakaoTalk、Zalo 及其他通讯渠道。",
              "身份核验、办理入住及住宿登记流程。",
              "付款及使用服务的过程。",
              "监控摄像系统。",
              "技术系统及网站管理工具。"
            ]
          },
          {
            "type": "paragraph",
            "text": "客户有责任提供准确、完整的信息，并在信息发生变化时及时更新。"
          },
          {
            "type": "paragraph",
            "text": "如客户提供他人的个人数据，则必须拥有提供该信息的权利或合法依据。"
          }
        ]
      },
      {
        "title": "4. 个人数据处理目的",
        "blocks": [
          {
            "type": "paragraph",
            "text": "我们处理个人数据的目的包括："
          },
          {
            "type": "bullets",
            "items": [
              "接收、确认及管理预订。",
              "核实入住客人及访客的身份。",
              "核实在越南合法停留的资格。",
              "向有管辖权的国家机关办理住宿登记申报。",
              "提供住宿服务及客户支持。",
              "处理付款、退款、发票及会计凭证。",
              "维护治安、秩序与安全，并保护财产。",
              "防范、发现及处理欺诈或违法行为。",
              "解决投诉及争议，保护各方合法权利和利益。",
              "管理、维护及改善服务质量、预订系统及网站。",
              "履行法律规定的其他义务。"
            ]
          },
          {
            "type": "paragraph",
            "text": "将个人数据用于广告、营销或发送促销信息，应依照法律规定，在取得客户同意的基础上进行。"
          }
        ]
      },
      {
        "title": "5. 个人数据处理的合法依据",
        "blocks": [
          {
            "type": "paragraph",
            "text": "个人数据的处理依据法律允许的事由进行，包括数据主体的同意、履行合同义务、履行法定义务及法律 允许的其他情形。"
          },
          {
            "type": "paragraph",
            "text": "如为核实身份、办理住宿登记或履行法定义务而必须提供相关信息，拒绝提供该信息可能导致我们无法 确认预订、办理入住或继续提供服务。"
          },
          {
            "type": "paragraph",
            "text": "预订住宿或使用服务并不自动视为客户已同意所有个人数据处理目的。"
          }
        ]
      },
      {
        "title": "6. 与第三方共享个人数据",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel 不以商业目的出售或交易客户的个人数据。"
          },
          {
            "type": "paragraph",
            "text": "个人数据可能在必要范围内向以下各方提供或共享："
          },
          {
            "type": "bullets",
            "items": [
              "公安机关、出入境管理机关及其他有管辖权的国家机关。",
              "税务机关及依法提供会计服务的机构。",
              "在线预订平台及与预订交易相关的合作伙伴。",
              "银行及支付服务提供商。",
              "大楼物业管理方，仅限维护治安、安全及出入管理所需范围。",
              "管理软件、数据存储、信息技术及通讯服务提供商。",
              "为解决争议或保护合法权利和利益而有必要参与的法律顾问或其他相关方。"
            ]
          },
          {
            "type": "paragraph",
            "text": "数据共享限于相应的处理目的及合法依据所允许的范围。"
          }
        ]
      },
      {
        "title": "7. 个人数据跨境处理",
        "blocks": [
          {
            "type": "paragraph",
            "text": "在提供服务的过程中，我们可能使用由越南境内或境外机构提供的预订平台、通讯应用程序、存储系统 及技术服务。"
          },
          {
            "type": "paragraph",
            "text": "因此，个人数据可能在越南以外的其他国家或地区存储、访问或处理。"
          },
          {
            "type": "paragraph",
            "text": "如发生个人数据跨境传输，将按照越南个人数据保护法律的相关要求进行。"
          }
        ]
      },
      {
        "title": "8. 数据安全及保存期限",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel 采取适当的技术及管理措施，以降低个人数据遭受未经授权访问、丢失、泄 露、篡改或不当使用的风险。"
          },
          {
            "type": "paragraph",
            "text": "个人数据的访问权限仅限于承担与数据处理目的相关职责的个人及机构。"
          },
          {
            "type": "paragraph",
            "text": "个人数据将在以下目的所需的期限内保存："
          },
          {
            "type": "bullets",
            "items": [
              "提供并完成服务。",
              "履行住宿登记申报、会计、税务及其他法定义务。",
              "维护治安与安全，并防范欺诈。",
              "解决投诉及争议，保护合法权利和利益。"
            ]
          },
          {
            "type": "paragraph",
            "text": "当不再具有合法的保存依据或目的时，数据将依法删除、销毁或以其他方式处理。"
          },
          {
            "type": "paragraph",
            "text": "尽管我们采取适当的安全措施，但任何电子数据传输或存储方式均无法保证绝对安全。"
          },
          {
            "type": "paragraph",
            "text": "如发生个人数据安全事件，我们将依法采取应对及补救措施，并按规定履行通知义务。"
          }
        ]
      },
      {
        "title": "9. 付款信息安全",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel 不直接收集信用卡或借记卡信息用于处理付款。"
          },
          {
            "type": "paragraph",
            "text": "对于通过银行、预订平台或支付服务提供商进行的交易，付款信息的处理还适用相应机构的隐私政策。"
          },
          {
            "type": "paragraph",
            "text": "客户不应通过 SOHO Residence & Hotel 的任何通讯渠道发送银行密码、一次性验证码（OTP）、银行 卡安全码或交易验证信息。"
          }
        ]
      },
      {
        "title": "10. 监控摄像系统",
        "blocks": [
          {
            "type": "paragraph",
            "text": "以下区域设有监控摄像头："
          },
          {
            "type": "bullets",
            "items": [
              "大楼大堂。",
              "电梯。",
              "走廊。",
              "行李寄存室。"
            ]
          },
          {
            "type": "paragraph",
            "text": "监控摄像系统用于维护治安及安全、管理人员出入、保护财产、防范违规行为，并协助核实和处理突发 事件。"
          },
          {
            "type": "paragraph",
            "text": "根据所在区域，监控摄像系统由 SOHO Residence & Hotel 或大楼物业管理方负责管理。"
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel 不在任何供客人入住的公寓内部安装监控摄像头。"
          },
          {
            "type": "paragraph",
            "text": "监控录像仅在上述目的所需范围内进行管理、保存及使用，并可用于解决争议或依法向有管辖权的国家 机关提供。"
          },
          {
            "type": "paragraph",
            "text": "对监控录像的访问、使用及共享须具有合法的目的和依据，并保护相关个人的隐私。"
          }
        ]
      },
      {
        "title": "11. 儿童个人数据保护",
        "blocks": [
          {
            "type": "paragraph",
            "text": "儿童个人数据可能在确定入住人数、办理住宿登记、保障安全及履行法定义务所需的范围内收集。"
          },
          {
            "type": "paragraph",
            "text": "儿童个人数据的处理按照法律规定进行，包括在法律要求时取得儿童、父母或法定监护人的同意。"
          }
        ]
      },
      {
        "title": "12. Cookie 及网站追踪技术",
        "blocks": [
          {
            "type": "paragraph",
            "text": "网站 sohoresidencehotel.vn 可能使用 Cookie 及类似技术，以实现以下目的："
          },
          {
            "type": "bullets",
            "items": [
              "维持网站的必要功能。",
              "记住用户的语言偏好及设置。",
              "支持搜索及预订流程。",
              "分析网站性能，改善用户体验。",
              "保障系统安全。"
            ]
          },
          {
            "type": "paragraph",
            "text": "对于依法须取得用户同意的非必要 Cookie，将通过符合法律规定的同意机制进行使用。"
          },
          {
            "type": "paragraph",
            "text": "用户可通过浏览器设置或网站提供的 Cookie 管理工具（如有）管理或禁用 Cookie。"
          },
          {
            "type": "paragraph",
            "text": "禁用某些必要 Cookie 可能影响网站功能的正常使用。"
          }
        ]
      },
      {
        "title": "13. 个人数据主体的权利",
        "blocks": [
          {
            "type": "paragraph",
            "text": "根据越南法律，个人数据主体享有相应的权利，包括："
          },
          {
            "type": "bullets",
            "items": [
              "知悉个人数据处理活动的权利。",
              "同意及撤回同意的权利。",
              "访问、查看及要求更正个人数据的权利。",
              "要求提供个人数据的权利。",
              "要求删除个人数据的权利。",
              "要求限制个人数据处理或对此提出异议的权利。",
              "依法提出投诉、举报、提起诉讼及要求损害赔偿的权利。",
              "法律认可的其他权利。"
            ]
          },
          {
            "type": "paragraph",
            "text": "客户可联系 SOHO Residence & Hotel 行使上述权利。"
          },
          {
            "type": "paragraph",
            "text": "在处理请求前，我们可能要求核实身份，以防止个人数据遭受未经授权的访问或更改。"
          },
          {
            "type": "paragraph",
            "text": "撤回同意或要求删除数据不影响此前已进行的数据处理活动的合法性，也不免除依法保存或处理数据的 义务。"
          }
        ]
      },
      {
        "title": "14. 第三方链接及服务",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel 的网站可能包含指向第三方运营的网站、应用程序或服务的链接。"
          },
          {
            "type": "paragraph",
            "text": "第三方可根据其各自管理范围内的数据处理活动适用独立的隐私政策。"
          },
          {
            "type": "paragraph",
            "text": "客户在提供个人信息之前，应查阅相关机构的隐私政策。"
          }
        ]
      },
      {
        "title": "15. 适用法律及政策更新",
        "blocks": [
          {
            "type": "paragraph",
            "text": "本隐私政策受越南法律管辖，并依据越南法律进行解释。"
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel 可根据实际经营情况、技术系统及现行法律更新本政策。"
          },
          {
            "type": "paragraph",
            "text": "最新版本在官方网站 sohoresidencehotel.vn 上公布。"
          },
          {
            "type": "paragraph",
            "text": "如个人数据处理目的或范围发生变化，且法律要求通知或重新取得同意，我们将按照相应的法律规定执 行。"
          }
        ]
      },
      {
        "title": "16. 联系方式",
        "blocks": [
          {
            "type": "paragraph",
            "text": "如有关于个人数据保护的任何问题、请求或投诉，请联系："
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel"
          },
          {
            "type": "bullets",
            "items": [
              "地址：100 Cô Giang, 胡志明市，越南。",
              "网站：https://sohoresidencehotel.vn",
              "电子邮箱：booking@sohoresidencehotel.vn",
              "热线 / WhatsApp / Zalo：+84 91 771 9966",
              "微信（WeChat）/ KakaoTalk：sohoresidencehotel"
            ]
          }
        ]
      }
    ]
  }
};

export const TERMS_CONTENT: Record<LegalLocale, LegalDocument> = {
  "vi": {
    "eyebrow": "ĐIỀU KHOẢN & NỘI QUY",
    "heading": "Điều Khoản Dịch Vụ",
    "updated": "Cập nhật lần cuối: 18/12/2026",
    "intro": [
      "Các điều khoản dịch vụ dưới đây áp dụng đối với khách hàng đặt phòng trực tiếp qua website",
      "chính thức sohoresidencehotel.vn của SOHO Residence & Hotel.",
      "Quý khách vui lòng đọc kỹ và xác nhận đồng ý với các điều khoản trước khi hoàn tất đặt",
      "phòng."
    ],
    "sections": [
      {
        "title": "1. Đặt phòng và xác nhận",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Sau khi hoàn tất quá trình đặt phòng trên website, quý khách sẽ nhận được thông tin xác nhận và mã đặt phòng (Booking ID)."
          },
          {
            "type": "paragraph",
            "text": "Quý khách có trách nhiệm cung cấp chính xác họ tên, số điện thoại, địa chỉ email, số lượng khách, độ tuổi trẻ em và thời gian lưu trú."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel có thể hỗ trợ điều chỉnh thông tin người lưu trú sau khi xác minh đặt phòng."
          },
          {
            "type": "paragraph",
            "text": "Chúng tôi cung cấp dịch vụ lưu trú theo hạng căn hộ, không theo số căn hộ cụ thể. Hình ảnh trên website mang tính tham khảo cho từng hạng căn hộ. Nội thất, cách bố trí, tầng và hướng nhìn có thể khác nhau tùy theo căn hộ được phân bổ."
          }
        ]
      },
      {
        "title": "2. Điều kiện nhận phòng và giấy tờ tùy thân",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Tất cả khách lưu trú phải cung cấp giấy tờ tùy thân bản gốc, hợp lệ và còn hiệu lực tại thời điểm nhận phòng."
          },
          {
            "type": "bullets",
            "items": [
              "Khách Việt Nam: Thẻ căn cước, căn cước công dân hoặc hộ chiếu hợp lệ.",
              "Khách nước ngoài: Hộ chiếu bản gốc còn hiệu lực, kèm thị thực (visa), dấu nhập cảnh hoặc giấy tờ chứng minh quyền lưu trú hợp pháp tại Việt Nam."
            ]
          },
          {
            "type": "paragraph",
            "text": "Thời hạn lưu trú hợp pháp tại Việt Nam phải bao gồm toàn bộ thời gian lưu trú đã đặt."
          },
          {
            "type": "paragraph",
            "text": "Giấy tờ tùy thân phải thuộc về chính người lưu trú thực tế. Hình ảnh, bản photocopy hoặc bản sao không được chấp nhận thay thế bản gốc, ngoại trừ giấy tờ điện tử được pháp luật công nhận hoặc trường hợp xác minh từ xa theo quy trình tự nhận phòng được SOHO Residence & Hotel chấp thuận."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel thực hiện xác minh danh tính và khai báo lưu trú theo quy định pháp luật Việt Nam."
          },
          {
            "type": "paragraph",
            "text": "Chúng tôi có quyền từ chối nhận phòng hoặc chấm dứt việc cung cấp dịch vụ lưu trú nếu khách không cung cấp đầy đủ giấy tờ hợp lệ hoặc không đáp ứng điều kiện lưu trú hợp pháp tại Việt Nam."
          },
          {
            "type": "paragraph",
            "text": "Việc hoàn tiền hoặc áp dụng phí trong trường hợp này được xử lý theo điều kiện đặt phòng và quy định pháp luật hiện hành."
          }
        ]
      },
      {
        "title": "3. Giờ nhận phòng và trả phòng",
        "blocks": [
          {
            "type": "bullets",
            "items": [
              "Nhận phòng (Check-in): Từ 14:00.",
              "Trả phòng (Check-out): Chậm nhất 12:00 trưa.",
              "Tất cả thời gian được tính theo giờ địa phương Việt Nam (UTC+7)."
            ]
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel hoạt động theo mô hình căn hộ dịch vụ trong tòa nhà dân cư, có văn phòng và nhân viên hỗ trợ tại tòa nhà."
          },
          {
            "type": "paragraph",
            "text": "Nhân viên lễ tân và bảo vệ tại sảnh tòa nhà không phải là nhân viên của SOHO Residence & Hotel."
          },
          {
            "type": "paragraph",
            "text": "Khi đến sảnh, quý khách vui lòng liên hệ với chúng tôi. Nhân viên sẽ xuống đón và hỗ trợ nhận phòng."
          },
          {
            "type": "paragraph",
            "text": "Đối với khách đến sau 23:00, quý khách cần liên hệ trước để được hướng dẫn tự nhận phòng (Self check-in). Nhân viên vẫn có mặt tại tòa nhà để hỗ trợ khi cần thiết."
          },
          {
            "type": "paragraph",
            "text": "Nhận phòng sớm và trả phòng muộn phụ thuộc vào tình trạng phòng trống, cần được xác nhận trước và có thể phát sinh phụ phí."
          },
          {
            "type": "paragraph",
            "text": "Để đảm bảo có phòng trước giờ nhận phòng tiêu chuẩn, quý khách cần đặt thêm đêm liền trước."
          }
        ]
      },
      {
        "title": "4. Sức chứa và chính sách trẻ em",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Hạng căn hộ",
              "Diện tích tham khảo",
              "Số khách tiêu chuẩn",
              "Số khách tối đa"
            ],
            "rows": [
              [
                "Studio",
                "30 m²",
                "2",
                "3"
              ],
              [
                "Căn hộ 2 phòng ngủ",
                "55 m²",
                "4",
                "6"
              ],
              [
                "Căn hộ 3 phòng ngủ",
                "95 m²",
                "6",
                "8"
              ]
            ]
          },
          {
            "type": "bullets",
            "items": [
              "Trẻ em dưới 6 tuổi được lưu trú miễn phí khi sử dụng giường có sẵn.",
              "Trẻ em từ đủ 6 tuổi được tính như người lớn khi xác định giá phòng.",
              "Độ tuổi của trẻ em được xác định tại ngày nhận phòng.",
              "Phụ thu khách tính phí vượt số khách tiêu chuẩn là 300.000 VNĐ/người/đêm, nếu khoản phụ thu chưa được bao gồm trong giá đặt phòng.",
              "Sức chứa tối đa bao gồm tất cả người lớn và trẻ em, kể cả trẻ em được lưu trú miễn phí."
            ]
          },
          {
            "type": "paragraph",
            "text": "Quý khách có trách nhiệm khai báo chính xác số lượng khách và độ tuổi trẻ em khi đặt phòng."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel có quyền từ chối tiếp nhận số lượng khách vượt quá sức chứa tối đa của căn hộ."
          }
        ]
      },
      {
        "title": "5. Giá phòng và thanh toán",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Giá phòng trên website được hiển thị bằng đồng Việt Nam (VND) và có thể thay đổi tùy theo ngày lưu trú, hạng căn hộ, số lượng khách và điều kiện đặt phòng."
          },
          {
            "type": "paragraph",
            "text": "Giá phòng chỉ bao gồm dịch vụ lưu trú (Room Only), không bao gồm các bữa ăn."
          },
          {
            "type": "paragraph",
            "text": "Các phương thức thanh toán được chấp nhận bao gồm:"
          },
          {
            "type": "bullets",
            "items": [
              "Tiền mặt.",
              "Chuyển khoản ngân hàng.",
              "Chuyển tiền quốc tế qua Wise, Zelle hoặc phương thức khác được SOHO Residence & Hotel xác nhận."
            ]
          },
          {
            "type": "paragraph",
            "text": "Chúng tôi không chấp nhận thanh toán trực tiếp bằng thẻ tín dụng hoặc thẻ ghi nợ."
          },
          {
            "type": "paragraph",
            "text": "Tùy theo điều kiện đặt phòng, quý khách có thể được yêu cầu đặt cọc hoặc thanh toán trước một phần hoặc toàn bộ giá trị đặt phòng."
          },
          {
            "type": "paragraph",
            "text": "Quý khách chỉ nên thực hiện thanh toán theo thông tin tài khoản được công bố trên website chính thức hoặc được xác nhận trực tiếp bởi SOHO Residence & Hotel."
          }
        ]
      },
      {
        "title": "6. Thay đổi, hủy phòng và hoàn tiền",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Hủy phòng ít nhất 30 ngày (720 giờ) trước giờ nhận phòng: Miễn phí hủy phòng."
          },
          {
            "type": "paragraph",
            "text": "Hủy phòng từ đủ 14 ngày (336 giờ) đến dưới 30 ngày: Phí hủy bằng 50% tổng giá trị đặt phòng."
          },
          {
            "type": "paragraph",
            "text": "Hủy phòng dưới 14 ngày hoặc không đến nhận phòng (No-show): Thu 100% tổng giá trị đặt phòng, không hoàn tiền."
          },
          {
            "type": "paragraph",
            "text": "Tất cả thời hạn được tính ngược từ 14:00 ngày nhận phòng đã đặt, theo giờ địa phương Việt Nam (UTC+7)."
          },
          {
            "type": "paragraph",
            "text": "Số tiền hoàn lại, nếu có, bằng số tiền đã thanh toán sau khi khấu trừ phí hủy tương ứng."
          },
          {
            "type": "paragraph",
            "text": "Việc thay đổi ngày lưu trú, hạng căn hộ hoặc số lượng khách phụ thuộc vào tình trạng phòng trống và có thể phát sinh chênh lệch giá."
          },
          {
            "type": "paragraph",
            "text": "Quý khách có nhu cầu thay đổi hoặc hủy phòng vui lòng liên hệ trực tiếp với SOHO Residence & Hotel và cung cấp mã đặt phòng (Booking ID)."
          },
          {
            "type": "paragraph",
            "text": "Yêu cầu thay đổi hoặc hủy phòng chỉ có hiệu lực sau khi được chúng tôi xác nhận."
          }
        ]
      },
      {
        "title": "7. Đăng ký khách lưu trú và khách đến thăm",
        "blocks": []
      },
      {
        "title": "7.1. Quy định đăng ký",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Tất cả khách lưu trú và khách đến thăm căn hộ phải được đăng ký với SOHO Residence & Hotel và cung cấp giấy tờ tùy thân hợp lệ."
          },
          {
            "type": "paragraph",
            "text": "Đối với người nước ngoài, hộ chiếu và giấy tờ chứng minh quyền lưu trú hợp pháp tại Việt Nam phải còn hiệu lực."
          },
          {
            "type": "paragraph",
            "text": "Khách đến thăm phải hoàn tất đăng ký và được chấp thuận trước 21:00."
          },
          {
            "type": "paragraph",
            "text": "Chúng tôi không tiếp nhận đăng ký khách đến thăm sau 21:00."
          },
          {
            "type": "paragraph",
            "text": "Nghiêm cấm sự hiện diện của người chưa đăng ký trong căn hộ sau 21:00."
          }
        ]
      },
      {
        "title": "7.2. Vi phạm quy định đăng ký lưu trú",
        "blocks": [
          {
            "type": "paragraph",
            "text": "NGHIÊM CẤM CHO NGƯỜI CHƯA ĐĂNG KÝ LƯU TRÚ QUA ĐÊM."
          },
          {
            "type": "paragraph",
            "text": "Việc tự ý cho người chưa đăng ký lưu trú qua đêm có thể khiến SOHO Residence & Hotel bị xử phạt hành chính, đồng thời phát sinh chi phí nhân sự, giải trình, làm việc với cơ quan chức năng và thực hiện các thủ tục hành chính liên quan."
          },
          {
            "type": "paragraph",
            "text": "Phí xử lý vi phạm: 12.500.000 VNĐ/người lưu trú qua đêm chưa đăng ký."
          },
          {
            "type": "paragraph",
            "text": "Khoản phí này do SOHO Residence & Hotel áp dụng nhằm bù đắp các chi phí và thiệt hại phát sinh từ hành vi vi phạm của khách, trong phạm vi pháp luật cho phép."
          }
        ]
      },
      {
        "title": "7.3. Cư trú bất hợp pháp",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Nghiêm cấm tiếp nhận, cho ở nhờ hoặc chứa chấp người nước ngoài đang cư trú bất hợp pháp tại Việt Nam."
          },
          {
            "type": "paragraph",
            "text": "Trường hợp phát hiện khách lưu trú tự ý đưa vào căn hộ hoặc cho lưu trú người nước ngoài đã hết thời hạn lưu trú được phép hoặc không có giấy tờ chứng minh quyền lưu trú hợp pháp tại Việt Nam, SOHO Residence & Hotel sẽ báo cáo ngay cho cơ quan công an có thẩm quyền."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel có quyền từ chối tiếp nhận khách đến thăm hoặc chấm dứt dịch vụ lưu trú đối với khách có hành vi vi phạm nghiêm trọng, phù hợp với quy định pháp luật."
          },
          {
            "type": "paragraph",
            "text": "Khách đặt phòng có trách nhiệm đảm bảo tất cả những người cùng lưu trú và khách đến thăm tuân thủ các quy định trên."
          }
        ]
      },
      {
        "title": "8. Nội quy lưu trú",
        "blocks": []
      },
      {
        "title": "8.1. Giờ giữ yên lặng",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Giờ giữ yên lặng được áp dụng từ 22:00 đến 08:00 sáng hôm sau."
          },
          {
            "type": "paragraph",
            "text": "Trong thời gian này, quý khách không được mở nhạc lớn, tổ chức tiệc hoặc thực hiện các hoạt động gây tiếng ồn ảnh hưởng đến cư dân và khách lưu trú khác."
          },
          {
            "type": "paragraph",
            "text": "Quý khách có trách nhiệm giữ gìn trật tự chung của tòa nhà trong suốt thời gian lưu trú."
          }
        ]
      },
      {
        "title": "8.2. Hút thuốc",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Nghiêm cấm hút thuốc bên trong căn hộ."
          },
          {
            "type": "paragraph",
            "text": "Quý khách chỉ được phép hút thuốc tại ban công."
          },
          {
            "type": "paragraph",
            "text": "Vi phạm quy định hút thuốc bên trong căn hộ sẽ phát sinh phí xử lý và khử mùi 2.500.000 VNĐ."
          }
        ]
      },
      {
        "title": "8.3. Xử lý rác thải",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Phòng rác được bố trí tại mỗi tầng, sát cửa sổ cạnh khu vực thang máy."
          },
          {
            "type": "paragraph",
            "text": "Khi cần xử lý rác trong thời gian lưu trú, quý khách phải bỏ rác vào đúng thùng chứa bên trong phòng rác."
          },
          {
            "type": "paragraph",
            "text": "Không được để rác ngoài cửa phòng rác, hành lang hoặc các khu vực công cộng."
          },
          {
            "type": "paragraph",
            "text": "Mức phạt đối với hành vi vi phạm quy định xử lý rác thải do Ban quản lý tòa nhà áp dụng là 1.000.000 VNĐ."
          },
          {
            "type": "paragraph",
            "text": "Khi trả phòng, quý khách không cần tự mang rác đi đổ. Nhân viên buồng phòng sẽ xử lý rác còn lại bên trong căn hộ."
          }
        ]
      },
      {
        "title": "8.4. An ninh và các hành vi bị nghiêm cấm",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Nghiêm cấm các hành vi sau:"
          },
          {
            "type": "bullets",
            "items": [
              "Sử dụng, tàng trữ hoặc mua bán trái phép ma túy và các chất bị pháp luật cấm.",
              "Hoạt động mại dâm.",
              "Chứa chấp người cư trú bất hợp pháp.",
              "Tổ chức tiệc gây mất an ninh, trật tự.",
              "Gây nguy hiểm hoặc ảnh hưởng đến sự an toàn của người khác.",
              "Các hành vi vi phạm pháp luật Việt Nam."
            ]
          },
          {
            "type": "paragraph",
            "text": "Các hành vi có dấu hiệu vi phạm pháp luật sẽ được báo cáo đến cơ quan chức năng có thẩm quyền."
          }
        ]
      },
      {
        "title": "9. Dịch vụ buồng phòng và tiện ích",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Thời gian phục vụ buồng phòng: 10:00-16:30 hằng ngày."
          },
          {
            "type": "paragraph",
            "text": "Đối với kỳ lưu trú từ 3 đêm trở lên, quý khách có thể yêu cầu dịch vụ dọn phòng miễn phí định kỳ 2-3 ngày một lần."
          },
          {
            "type": "paragraph",
            "text": "Yêu cầu dọn phòng cần được gửi trước ít nhất 1 ngày. Thời gian thực hiện phụ thuộc vào lịch phục vụ của nhân viên buồng phòng."
          },
          {
            "type": "paragraph",
            "text": "Các yêu cầu bổ sung khăn, nước uống và vật dụng tiêu hao được phục vụ trong khung giờ buồng phòng."
          },
          {
            "type": "paragraph",
            "text": "Các căn hộ được trang bị máy giặt tại ban công. Dịch vụ hỗ trợ sử dụng máy sấy chung được cung cấp theo yêu cầu và tùy tình trạng sẵn có."
          },
          {
            "type": "paragraph",
            "text": "Lò vi sóng và một số thiết bị bổ sung có thể được cung cấp theo yêu cầu, tùy tình trạng sẵn có."
          },
          {
            "type": "paragraph",
            "text": "Quý khách có trách nhiệm sử dụng các thiết bị và tiện ích đúng mục đích, đảm bảo an toàn trong suốt thời gian lưu trú."
          }
        ]
      },
      {
        "title": "10. Gửi hành lý và bảo quản tài sản",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel hỗ trợ gửi hành lý miễn phí tại khu vực lưu trữ được chỉ định. Quý khách vui lòng liên hệ nhân viên để được hướng dẫn."
          },
          {
            "type": "paragraph",
            "text": "Quý khách có trách nhiệm tự bảo quản tiền mặt, giấy tờ tùy thân, trang sức và các vật dụng có giá trị."
          },
          {
            "type": "paragraph",
            "text": "Quý khách có trách nhiệm bảo quản thẻ thang máy, thiết bị, nội thất và các tài sản được bàn giao trong thời gian lưu trú."
          },
          {
            "type": "paragraph",
            "text": "Trường hợp mất mát hoặc hư hỏng do lỗi của khách, chi phí bồi thường được xác định dựa trên thiệt hại thực tế và chi phí sửa chữa hoặc thay thế hợp lý."
          },
          {
            "type": "paragraph",
            "text": "Trách nhiệm đối với tài sản của khách được xác định theo quy định pháp luật hiện hành."
          }
        ]
      },
      {
        "title": "11. Trách nhiệm và xử lý vi phạm",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Quý khách có trách nhiệm tuân thủ các điều khoản dịch vụ của SOHO Residence & Hotel, nội quy của Ban quản lý tòa nhà và pháp luật Việt Nam."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel có quyền từ chối nhận phòng hoặc chấm dứt việc cung cấp dịch vụ lưu trú trong trường hợp khách:"
          },
          {
            "type": "bullets",
            "items": [
              "Không đáp ứng điều kiện nhận phòng hoặc lưu trú hợp pháp.",
              "Vi phạm nghiêm trọng quy định đăng ký khách lưu trú và khách đến thăm.",
              "Vi phạm nghiêm trọng nội quy lưu trú.",
              "Gây mất an ninh, trật tự hoặc ảnh hưởng đến sự an toàn của người khác.",
              "Thực hiện các hành vi vi phạm pháp luật."
            ]
          },
          {
            "type": "paragraph",
            "text": "Việc xử lý vi phạm, chấm dứt dịch vụ và hoàn tiền, nếu có, được thực hiện phù hợp với điều kiện đặt phòng và quy định pháp luật hiện hành."
          },
          {
            "type": "paragraph",
            "text": "Quý khách có trách nhiệm thanh toán các khoản phí vi phạm hợp lệ và bồi thường thiệt hại phát sinh do hành vi vi phạm của mình theo quy định pháp luật."
          },
          {
            "type": "paragraph",
            "text": "Các khoản phạt do Ban quản lý tòa nhà hoặc cơ quan nhà nước có thẩm quyền áp dụng được phân biệt với phí dịch vụ, phí xử lý vi phạm và khoản bồi thường thiệt hại của SOHO Residence & Hotel."
          }
        ]
      },
      {
        "title": "12. Bảo vệ dữ liệu cá nhân",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Việc thu thập, sử dụng, lưu trữ và bảo vệ dữ liệu cá nhân của quý khách được thực hiện theo Chính sách bảo mật được công bố trên website chính thức của SOHO Residence & Hotel và quy định pháp luật Việt Nam."
          },
          {
            "type": "paragraph",
            "text": "Quý khách vui lòng tham khảo Chính sách bảo mật để biết thêm thông tin về hoạt động xử lý dữ liệu cá nhân và các quyền liên quan."
          }
        ]
      },
      {
        "title": "13. Luật áp dụng và hiệu lực",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Các điều khoản dịch vụ này được điều chỉnh và giải thích theo pháp luật Việt Nam."
          },
          {
            "type": "paragraph",
            "text": "Không nội dung nào trong các điều khoản này nhằm loại trừ hoặc hạn chế các quyền hợp pháp của khách hàng theo quy định pháp luật."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel có thể cập nhật các điều khoản dịch vụ để phù hợp với hoạt động kinh doanh và quy định pháp luật hiện hành."
          },
          {
            "type": "paragraph",
            "text": "Phiên bản mới nhất được công bố trên website chính thức sohoresidencehotel.vn."
          },
          {
            "type": "paragraph",
            "text": "Các thay đổi không làm ảnh hưởng đến những quyền và nghĩa vụ đã được xác lập đối với đặt phòng đã xác nhận, trừ trường hợp có sự thỏa thuận giữa các bên hoặc pháp luật có quy định khác."
          }
        ]
      },
      {
        "title": "14. Thông tin liên hệ",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel"
          },
          {
            "type": "bullets",
            "items": [
              "Địa chỉ: 100 Cô Giang, TP. Hồ Chí Minh, Việt Nam.",
              "Website: https://sohoresidencehotel.vn",
              "Email: booking@sohoresidencehotel.vn",
              "Hotline / WhatsApp / Zalo: +84 91 771 9966",
              "WeChat / KakaoTalk: sohoresidencehotel"
            ]
          }
        ]
      }
    ]
  },
  "en": {
    "eyebrow": "TERMS & CONDITIONS",
    "heading": "Terms & Conditions",
    "updated": "Last updated: 18 December 2026",
    "intro": [
      "These Terms and Conditions apply to guests who book accommodation directly through the",
      "official website of SOHO Residence & Hotel, sohoresidencehotel.vn.",
      "Please read and agree to these Terms and Conditions before completing your booking."
    ],
    "sections": [
      {
        "title": "1. Reservations and confirmation",
        "blocks": [
          {
            "type": "paragraph",
            "text": "After completing your reservation on the website, you will receive a booking confirmation and a Booking ID."
          },
          {
            "type": "paragraph",
            "text": "You are responsible for providing accurate full names, telephone numbers, email addresses, the number of guests, the ages of children and the dates of your stay."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel may assist with updating guest details after verifying the reservation."
          },
          {
            "type": "paragraph",
            "text": "We offer accommodation by apartment category, not by specific apartment number. Images on the website are for reference for each apartment category. Furnishings, layout, floor and view may vary depending on the apartment assigned."
          }
        ]
      },
      {
        "title": "2. Check-in requirements and identification documents",
        "blocks": [
          {
            "type": "paragraph",
            "text": "All staying guests must provide valid original identification documents at check-in."
          },
          {
            "type": "bullets",
            "items": [
              "Vietnamese nationals: A valid identity card, citizen identity card or passport.",
              "Foreign nationals: A valid original passport, together with a visa, entry stamp or other documents establishing the right to stay legally in Vietnam."
            ]
          },
          {
            "type": "paragraph",
            "text": "The permitted period of stay in Vietnam must cover the entire booked period of accommodation."
          },
          {
            "type": "paragraph",
            "text": "Identification documents must belong to the person actually staying. Photographs, photocopies and other copies are not accepted in place of originals, except for electronic identification documents recognized by law or remote verification under a self check-in procedure approved by SOHO Residence & Hotel."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel verifies guest identities and registers their stays in accordance with Vietnamese law."
          },
          {
            "type": "paragraph",
            "text": "We reserve the right to refuse check-in or discontinue accommodation services if guests fail to provide complete and valid documents or do not satisfy the requirements for a lawful stay in Vietnam."
          },
          {
            "type": "paragraph",
            "text": "Any refund or charge in such cases will be handled in accordance with the applicable booking conditions and law."
          }
        ]
      },
      {
        "title": "3. Check-in and check-out times",
        "blocks": [
          {
            "type": "bullets",
            "items": [
              "Check-in: From 14:00.",
              "Check-out: No later than 12:00 noon.",
              "All times are in Vietnam local time (UTC+7)."
            ]
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel operates serviced apartments within a residential building, with an on-site office and support staff."
          },
          {
            "type": "paragraph",
            "text": "The building's lobby reception and security personnel are not employees of SOHO Residence & Hotel."
          },
          {
            "type": "paragraph",
            "text": "Please contact us upon arrival at the lobby. Our staff will come down to welcome you and assist with check-in."
          },
          {
            "type": "paragraph",
            "text": "Guests arriving after 23:00 must contact us in advance for self check-in instructions. Staff remain on site to provide assistance if needed."
          },
          {
            "type": "paragraph",
            "text": "Early check-in and late check-out are subject to availability, require advance confirmation and may incur an additional charge."
          },
          {
            "type": "paragraph",
            "text": "To guarantee access to an apartment before the standard check-in time, you must book the preceding night."
          }
        ]
      },
      {
        "title": "4. Occupancy and child policy",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Apartment category",
              "Approx. area",
              "Standard occupancy",
              "Maximum occupancy"
            ],
            "rows": [
              [
                "Studio",
                "30 m²",
                "2",
                "3"
              ],
              [
                "2-bedroom apartment",
                "55 m²",
                "4",
                "6"
              ],
              [
                "3-bedroom apartment",
                "95 m²",
                "6",
                "8"
              ]
            ]
          },
          {
            "type": "bullets",
            "items": [
              "Children under 6 years old stay free of charge when using existing bedding.",
              "Children aged 6 or older are counted as adults for pricing purposes.",
              "A child's age is determined on the check-in date.",
              "A surcharge of VND 300,000 per additional paying guest per night applies above the standard occupancy, unless already included in the booking price.",
              "Maximum occupancy includes all adults and children, including children staying free of charge."
            ]
          },
          {
            "type": "paragraph",
            "text": "You are responsible for accurately declaring the number of guests and the ages of children when booking."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel reserves the right to refuse guests exceeding the apartment's maximum occupancy."
          }
        ]
      },
      {
        "title": "5. Prices and payment",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Prices on the website are displayed in Vietnamese dong (VND) and may vary according to the dates of stay, apartment category, number of guests and booking conditions."
          },
          {
            "type": "paragraph",
            "text": "Rates are for accommodation only (Room Only) and do not include meals."
          },
          {
            "type": "paragraph",
            "text": "Accepted payment methods include:"
          },
          {
            "type": "bullets",
            "items": [
              "Cash.",
              "Bank transfer.",
              "International money transfer through Wise, Zelle or another method confirmed by SOHO Residence & Hotel."
            ]
          },
          {
            "type": "paragraph",
            "text": "We do not directly accept credit or debit card payments."
          },
          {
            "type": "paragraph",
            "text": "Depending on the booking conditions, you may be required to pay a deposit or prepay part or all of the booking value."
          },
          {
            "type": "paragraph",
            "text": "Please make payments only using account details published on our official website or directly confirmed by SOHO Residence & Hotel."
          }
        ]
      },
      {
        "title": "6. Booking changes, cancellations and refunds",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Cancellation at least 30 days (720 hours) before check-in: Free cancellation."
          },
          {
            "type": "paragraph",
            "text": "Cancellation at least 14 days (336 hours) but less than 30 days before check-in: A cancellation fee of 50% of the total booking value applies."
          },
          {
            "type": "paragraph",
            "text": "Cancellation less than 14 days before check-in or failure to arrive (No-show): A fee of 100% of the total booking value applies. No refund will be issued."
          },
          {
            "type": "paragraph",
            "text": "All deadlines are calculated backward from 2:00 PM on the scheduled arrival date, based on Vietnam local time (UTC+7)."
          },
          {
            "type": "paragraph",
            "text": "Any applicable refund equals the amount already paid less the applicable cancellation fee."
          },
          {
            "type": "paragraph",
            "text": "Changes to dates of stay, apartment category or number of guests are subject to availability and may result in a price difference."
          },
          {
            "type": "paragraph",
            "text": "To request a change or cancellation, please contact SOHO Residence & Hotel directly and provide your Booking ID."
          },
          {
            "type": "paragraph",
            "text": "Requests for changes or cancellations take effect only after we have confirmed them."
          },
          {
            "type": "paragraph",
            "text": "Any applicable refund will be processed in accordance with the booking conditions using an appropriate payment method."
          }
        ]
      },
      {
        "title": "7. Guest and visitor registration",
        "blocks": []
      },
      {
        "title": "7.1. Registration requirements",
        "blocks": [
          {
            "type": "paragraph",
            "text": "All staying guests and visitors to the apartment must be registered with SOHO Residence & Hotel and provide valid identification documents."
          },
          {
            "type": "paragraph",
            "text": "Foreign nationals must have a valid passport and documents establishing their right to stay legally in Vietnam."
          },
          {
            "type": "paragraph",
            "text": "Visitors must complete registration and receive approval before 21:00."
          },
          {
            "type": "paragraph",
            "text": "We do not accept visitor registrations after 21:00."
          },
          {
            "type": "paragraph",
            "text": "Unregistered persons are strictly prohibited from being in the apartment after 21:00."
          }
        ]
      },
      {
        "title": "7.2. Violation of guest registration requirements",
        "blocks": [
          {
            "type": "paragraph",
            "text": "UNREGISTERED OVERNIGHT STAYS ARE STRICTLY PROHIBITED."
          },
          {
            "type": "paragraph",
            "text": "Allowing an unregistered person to stay overnight without authorization may result in administrative penalties being imposed on SOHO Residence & Hotel, as well as staff costs and expenses associated with providing explanations, dealing with competent authorities and completing related administrative procedures."
          },
          {
            "type": "paragraph",
            "text": "Registration Violation Fee: VND 12,500,000 per unregistered overnight guest."
          },
          {
            "type": "paragraph",
            "text": "This fee is imposed by SOHO Residence & Hotel to cover expenses and losses arising from the guest's violation, to the extent permitted by law."
          }
        ]
      },
      {
        "title": "7.3. Unlawful stay in Vietnam",
        "blocks": [
          {
            "type": "paragraph",
            "text": "It is strictly prohibited to admit, accommodate or harbor foreign nationals who are staying in Vietnam unlawfully."
          },
          {
            "type": "paragraph",
            "text": "If we discover that a staying guest has brought into the apartment or accommodated a foreign national whose permitted period of stay has expired or who lacks documents establishing the right to stay legally in Vietnam, SOHO Residence & Hotel will immediately report the matter to the competent police authorities."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel reserves the right to refuse visitors or discontinue accommodation services for guests who commit serious violations, in accordance with applicable law."
          },
          {
            "type": "paragraph",
            "text": "The person who made the reservation is responsible for ensuring that all fellow guests and visitors comply with these requirements."
          }
        ]
      },
      {
        "title": "8. House rules",
        "blocks": []
      },
      {
        "title": "8.1. Quiet hours",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Quiet hours are from 22:00 to 08:00 the following morning."
          },
          {
            "type": "paragraph",
            "text": "During these hours, guests must not play loud music, hold parties or engage in activities that generate noise disturbing residents or other guests."
          },
          {
            "type": "paragraph",
            "text": "Guests are responsible for respecting the building's peace and order throughout their stay."
          }
        ]
      },
      {
        "title": "8.2. Smoking",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Smoking inside the apartment is strictly prohibited."
          },
          {
            "type": "paragraph",
            "text": "Smoking is permitted only on the balcony."
          },
          {
            "type": "paragraph",
            "text": "Smoking inside the apartment will incur a cleaning and deodorization fee of VND 2,500,000."
          }
        ]
      },
      {
        "title": "8.3. Waste disposal",
        "blocks": [
          {
            "type": "paragraph",
            "text": "A garbage room is located on each floor, by the window next to the elevators."
          },
          {
            "type": "paragraph",
            "text": "When disposing of waste during your stay, please place it directly into the designated bins inside the garbage room."
          },
          {
            "type": "paragraph",
            "text": "Do not leave waste outside the garbage room, in corridors or in public areas."
          },
          {
            "type": "paragraph",
            "text": "The Building Management imposes a fine of VND 1,000,000 for violations of waste disposal rules."
          },
          {
            "type": "paragraph",
            "text": "At check-out, you do not need to take out the garbage. Housekeeping staff will dispose of any waste remaining inside the apartment."
          }
        ]
      },
      {
        "title": "8.4. Security and prohibited conduct",
        "blocks": [
          {
            "type": "paragraph",
            "text": "The following are strictly prohibited:"
          },
          {
            "type": "bullets",
            "items": [
              "Unlawful use, possession or sale of narcotics and other substances prohibited by law.",
              "Prostitution.",
              "Harboring persons who are staying unlawfully in Vietnam.",
              "Parties that disturb public order or security.",
              "Conduct that endangers or compromises the safety of others.",
              "Any violation of Vietnamese law."
            ]
          },
          {
            "type": "paragraph",
            "text": "Conduct suspected of violating the law will be reported to the competent authorities."
          }
        ]
      },
      {
        "title": "9. Housekeeping and amenities",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Housekeeping service hours: 10:00-16:30 daily."
          },
          {
            "type": "paragraph",
            "text": "For stays of 3 nights or more, guests may request complimentary housekeeping once every 2-3 days."
          },
          {
            "type": "paragraph",
            "text": "Housekeeping requests must be made at least one day in advance. The service time depends on the housekeeping schedule."
          },
          {
            "type": "paragraph",
            "text": "Requests for additional towels, drinking water and consumable amenities are serviced during housekeeping hours."
          },
          {
            "type": "paragraph",
            "text": "Apartments are equipped with washing machines on the balcony. Staff-assisted use of a shared dryer is available upon request, subject to availability."
          },
          {
            "type": "paragraph",
            "text": "Microwaves and certain additional appliances may be provided upon request, subject to availability."
          },
          {
            "type": "paragraph",
            "text": "Guests are responsible for using equipment and amenities appropriately and safely throughout their stay."
          }
        ]
      },
      {
        "title": "10. Luggage storage and personal property",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel offers complimentary luggage storage in a designated storage area."
          },
          {
            "type": "paragraph",
            "text": "Please contact our staff for assistance."
          },
          {
            "type": "paragraph",
            "text": "Guests are responsible for safeguarding their cash, identification documents, jewelry and valuables."
          },
          {
            "type": "paragraph",
            "text": "Guests are responsible for taking care of elevator access cards, appliances, furnishings and other property provided during their stay."
          },
          {
            "type": "paragraph",
            "text": "Where loss or damage is caused by a guest, compensation is determined based on the actual loss and reasonable repair or replacement costs."
          },
          {
            "type": "paragraph",
            "text": "Liability for guests' personal property is determined in accordance with applicable law."
          }
        ]
      },
      {
        "title": "11. Responsibilities and violations",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Guests are responsible for complying with the Terms and Conditions of SOHO Residence & Hotel, the rules of the Building Management and Vietnamese law."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel reserves the right to refuse check-in or discontinue accommodation services if a guest:"
          },
          {
            "type": "bullets",
            "items": [
              "Fails to satisfy check-in or lawful stay requirements.",
              "Seriously violates guest or visitor registration requirements.",
              "Seriously violates the house rules.",
              "Disturbs public order or security, or compromises the safety of others.",
              "Engages in conduct that violates the law."
            ]
          },
          {
            "type": "paragraph",
            "text": "Violations, termination of services and any applicable refunds will be handled in accordance with the booking conditions and applicable law."
          },
          {
            "type": "paragraph",
            "text": "Guests are responsible for paying valid violation fees and compensating for losses arising from their own violations, in accordance with the law."
          },
          {
            "type": "paragraph",
            "text": "Fines imposed by the Building Management or competent state authorities are distinct from"
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel's service charges, violation fees and claims for compensation."
          }
        ]
      },
      {
        "title": "12. Personal data protection",
        "blocks": [
          {
            "type": "paragraph",
            "text": "The collection, use, retention and protection of your personal data are governed by the Privacy Policy published on the official website of SOHO Residence & Hotel and by Vietnamese law."
          },
          {
            "type": "paragraph",
            "text": "Please refer to our Privacy Policy for further information about the processing of personal data and your related rights."
          }
        ]
      },
      {
        "title": "13. Governing law and effect",
        "blocks": [
          {
            "type": "paragraph",
            "text": "These Terms and Conditions are governed by and construed in accordance with the laws of Vietnam."
          },
          {
            "type": "paragraph",
            "text": "Nothing in these Terms and Conditions is intended to exclude or restrict any lawful rights of guests."
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel may update these Terms and Conditions to reflect its business operations and applicable law."
          },
          {
            "type": "paragraph",
            "text": "The latest version is published on our official website, sohoresidencehotel.vn."
          },
          {
            "type": "paragraph",
            "text": "Changes do not affect rights and obligations already established under confirmed reservations, unless otherwise agreed by the parties or required by law."
          }
        ]
      },
      {
        "title": "14. Contact information",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel"
          },
          {
            "type": "bullets",
            "items": [
              "Address: 100 Cô Giang, Ho Chi Minh City, Vietnam.",
              "Website: https://sohoresidencehotel.vn",
              "Email: booking@sohoresidencehotel.vn",
              "Hotline / WhatsApp / Zalo: +84 91 771 9966",
              "WeChat / KakaoTalk: sohoresidencehotel"
            ]
          }
        ]
      }
    ]
  },
  "zh": {
    "eyebrow": "服务条款与住客须知",
    "heading": "服务条款",
    "updated": "最后更新：2026年12月18日",
    "intro": [
      "以下服务条款适用于通过 SOHO Residence & Hotel 官方网站 sohoresidencehotel.vn 直接预订住宿的客户。",
      "请在完成预订前仔细阅读并确认同意本服务条款。"
    ],
    "sections": [
      {
        "title": "1. 预订与确认",
        "blocks": [
          {
            "type": "paragraph",
            "text": "在网站完成预订后，您将收到预订确认信息及预订编号（Booking ID）。"
          },
          {
            "type": "paragraph",
            "text": "您有责任提供准确的姓名、电话号码、电子邮箱、入住人数、儿童年龄及入住退房日期。"
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel 可在核实预订后协助更新入住人信息。"
          },
          {
            "type": "paragraph",
            "text": "本酒店按公寓房型提供住宿，不指定具体房号。网站图片仅作对应房型参考，实际分配公寓的家具、布局、楼层及景观可能有所不同。"
          }
        ]
      },
      {
        "title": "2. 入住条件与身份证明文件",
        "blocks": [
          {
            "type": "paragraph",
            "text": "所有入住客人办理入住时须提供真实、有效且在有效期内的身份证明文件原件："
          },
          {
            "type": "bullets",
            "items": [
              "越南公民：有效的身份证、公民身份证或护照。",
              "外籍人士：有效护照原件，以及签证、入境章或其他证明在越南合法停留资格的文件。"
            ]
          },
          {
            "type": "paragraph",
            "text": "在越南获准合法停留的期限必须覆盖所预订的全部住宿期间。"
          },
          {
            "type": "paragraph",
            "text": "身份证明文件须属于实际入住客人本人。不接受照片、复印件替代原件，法律认可的电子身份证明或经 SOHO Residence & Hotel 批准的自助入住远程核验流程除外。"
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel 依照越南法律核实客人身份并办理住宿登记申报。"
          },
          {
            "type": "paragraph",
            "text": "如客人未能提供完整有效的证件或不符合在越南合法停留的条件，本酒店有权拒绝办理入住或终止住宿服务。相关退款或费用将依据适用预订条件及现行法律处理。"
          }
        ]
      },
      {
        "title": "3. 入住与退房时间",
        "blocks": [
          {
            "type": "bullets",
            "items": [
              "入住时间（Check-in）：14:00 起。",
              "退房时间（Check-out）：最迟中午 12:00。",
              "所有时间均以越南当地时间（UTC+7）为准。"
            ]
          },
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel 采用住宅楼内服务式公寓运营模式，在大楼内设有办公室及服务人员。大楼大堂前台及保安人员并非 SOHO Residence & Hotel 员工。"
          },
          {
            "type": "paragraph",
            "text": "抵达大堂后请联系我们，工作人员将下楼迎接并协助办理入住。"
          },
          {
            "type": "paragraph",
            "text": "23:00 后抵达的客人须提前联系我们获取自助入住（Self check-in）指引。如有需要，大楼内仍有工作人员提供协助。"
          },
          {
            "type": "paragraph",
            "text": "提前入住及延迟退房视房态情况而定，须提前确认且可能产生额外费用。如需确保在标准入住时间前有房可用，请预订前一晚住宿。"
          }
        ]
      },
      {
        "title": "4. 入住人数与儿童政策",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "房型",
              "参考面积",
              "标准入住人数",
              "最大入住人数"
            ],
            "rows": [
              [
                "单间公寓（Studio）",
                "30 m²",
                "2",
                "3"
              ],
              [
                "两居室公寓",
                "55 m²",
                "4",
                "6"
              ],
              [
                "三居室公寓",
                "95 m²",
                "6",
                "8"
              ]
            ]
          },
          {
            "type": "bullets",
            "items": [
              "未满 6 周岁儿童使用现有床铺可免费入住。",
              "年满 6 周岁儿童按成人标准计费。",
              "儿童年龄以入住当日为准。",
              "超出标准入住人数的计费客人，每人每晚加收 300,000 越南盾附加费（如预订价格未包含该费用）。",
              "最大入住人数包含所有成人及儿童（含免费入住儿童）。"
            ]
          },
          {
            "type": "paragraph",
            "text": "预订时您有责任准确申报入住人数及儿童年龄。SOHO Residence & Hotel 有权拒绝超过公寓最大入住人数的客人入住。"
          }
        ]
      },
      {
        "title": "5. 房价与付款",
        "blocks": [
          {
            "type": "paragraph",
            "text": "网站房价以越南盾（VND）显示，可能随入住日期、房型、入住人数及预订条件而变化。房价仅含住宿（Room Only），不含餐饮。"
          },
          {
            "type": "paragraph",
            "text": "接受的付款方式包括："
          },
          {
            "type": "bullets",
            "items": [
              "现金。",
              "银行转账。",
              "通过 Wise、Zelle 或经 SOHO Residence & Hotel 确认的其他方式进行国际汇款。"
            ]
          },
          {
            "type": "paragraph",
            "text": "本酒店不直接接受信用卡或借记卡付款。根据预订条件，您可能需要支付定金或预付部分/全部预订款项。请仅向官方网站公布或经 SOHO Residence & Hotel 直接确认的账户付款。"
          }
        ]
      },
      {
        "title": "6. 预订变更、取消与退款",
        "blocks": [
          {
            "type": "paragraph",
            "text": "距入住时间至少 30 天（720 小时）取消预订：免费取消。"
          },
          {
            "type": "paragraph",
            "text": "距入住时间至少 14 天（336 小时）但不足 30 天取消预订：收取预订总金额的 50% 作为取消费用。"
          },
          {
            "type": "paragraph",
            "text": "距入住时间不足 14 天取消预订或未按预订入住（No-show）：收取预订总金额的 100%，不予退款。"
          },
          {
            "type": "paragraph",
            "text": "所有取消期限均自预定入住日期当天 14:00 起向前倒推计算，以越南当地时间（UTC+7）为准。如有退款，金额为已支付金额扣除相应取消费用后的余额。"
          },
          {
            "type": "paragraph",
            "text": "变更入住日期、房型或入住人数视房态而定，可能产生差价。如需变更或取消预订，请直接联系 SOHO Residence & Hotel 并提供预订编号（Booking ID），申请经我们确认后方可生效。"
          }
        ]
      },
      {
        "title": "7. 住客及访客登记",
        "blocks": [
          {
            "type": "paragraph",
            "text": "7.1. 登记要求：所有入住客人及访客均须向 SOHO Residence & Hotel 登记并提供有效身份证明文件。外籍人士须持有效护照及合法停留证明。访客须在 21:00 前完成登记并获批准；21:00 后不接受访客登记，严禁未登记人员在 21:00 后停留于公寓内。"
          },
          {
            "type": "paragraph",
            "text": "7.2. 违反住宿登记规定：严禁未登记人员在公寓内过夜。违反住宿登记规定处理费为每位未登记过夜人员 12,500,000 越南盾，用于弥补因违规导致的行政及运营成本与损失。"
          },
          {
            "type": "paragraph",
            "text": "7.3. 非法居留：严禁接纳、留宿或窝藏在越南非法居留的外籍人士。一经发现，SOHO Residence & Hotel 将立即向有管辖权的公安机关报告，并依法有权拒绝访客或终止住宿服务。预订人须确保所有同行住客及访客遵守上述规定。"
          }
        ]
      },
      {
        "title": "8. 住宿须知",
        "blocks": [
          {
            "type": "paragraph",
            "text": "8.1. 安静时段：每日 22:00 至次日 08:00 为安静时段，请勿大声播放音乐、举办派对或制造噪音影响邻近居民及其他住客。"
          },
          {
            "type": "paragraph",
            "text": "8.2. 吸烟规定：严禁在公寓室内吸烟，仅允许在阳台吸烟。违反室内禁烟规定将产生 2,500,000 越南盾清洁及除味费。"
          },
          {
            "type": "paragraph",
            "text": "8.3. 垃圾处理：每层电梯旁窗边均设有垃圾房，请将垃圾直接投入垃圾房内指定垃圾桶，切勿放置于门外、走廊或公共区域。大楼物业管理方对违规倾倒垃圾处以 1,000,000 越南盾罚款。退房时无需自行清理，客房人员将处理室内剩余垃圾。"
          },
          {
            "type": "bullets",
            "items": [
              "严禁非法使用、持有或贩卖毒品及违禁物品。",
              "严禁卖淫嫖娼等违法活动。",
              "严禁窝藏非法居留人员。",
              "严禁举办扰乱治安秩序的派对或危害他人安全的行为。",
              "任何涉嫌违法的行为都将报告有关主管机关。"
            ]
          }
        ]
      },
      {
        "title": "9. 客房清洁服务与设施",
        "blocks": [
          {
            "type": "paragraph",
            "text": "客房清洁服务时间：每日 10:00–16:30。连续入住 3 晚及以上的客人可申请每 2–3 天一次的免费客房清洁服务（须至少提前一天申请，具体时间视排班而定）。"
          },
          {
            "type": "paragraph",
            "text": "补充毛巾、饮用水及消耗品需求在客房服务时间内处理。公寓阳台配有洗衣机，公用烘干机、微波炉及部分附加设备可按需视可用情况提供。请安全合规使用所有设施。"
          }
        ]
      },
      {
        "title": "10. 行李寄存与财产保管",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel 在指定区域提供免费行李寄存服务，请联系工作人员协助。客人须自行妥善保管现金、证件、首饰及其他贵重物品。"
          },
          {
            "type": "paragraph",
            "text": "入住期间请妥善保管电梯门禁卡、设备、家具及其他交付财产。因客人过错造成遗失或损坏的，赔偿金额按实际损失及合理维修或更换费用确定。"
          }
        ]
      },
      {
        "title": "11. 责任与违规处理",
        "blocks": [
          {
            "type": "paragraph",
            "text": "客人须遵守 SOHO Residence & Hotel 服务条款、大楼物业管理规定及越南法律。如出现不符合入住/合法停留条件、严重违反登记规定或住宿须知、扰乱秩序或实施违法行为，本酒店有权拒绝入住或终止住宿服务。"
          },
          {
            "type": "paragraph",
            "text": "客人须依法支付有效违规处理费并赔偿因自身违规造成的损失。大楼物业管理方或国家机关所处的罚款与 SOHO Residence & Hotel 的服务费、违规处理费及赔偿款项相互独立。"
          }
        ]
      },
      {
        "title": "12. 个人数据保护",
        "blocks": [
          {
            "type": "paragraph",
            "text": "您的个人数据的收集、使用、保存及保护依照 SOHO Residence & Hotel 官方网站公布的《隐私政策》及越南法律执行。详情请参阅我们的《隐私政策》。"
          }
        ]
      },
      {
        "title": "13. 适用法律与效力",
        "blocks": [
          {
            "type": "paragraph",
            "text": "本服务条款受越南法律管辖并依其解释，且不排除或限制客人依法享有的任何合法权利。最新版本公布于官方网站 sohoresidencehotel.vn，条款更新不影响已确认预订所确立的权利和义务。"
          }
        ]
      },
      {
        "title": "14. 联系方式",
        "blocks": [
          {
            "type": "paragraph",
            "text": "SOHO Residence & Hotel"
          },
          {
            "type": "bullets",
            "items": [
              "地址：100 Cô Giang, 胡志明市，越南。",
              "网站：https://sohoresidencehotel.vn",
              "电子邮箱：booking@sohoresidencehotel.vn",
              "热线 / WhatsApp / Zalo：+84 91 771 9966",
              "微信（WeChat）/ KakaoTalk：sohoresidencehotel"
            ]
          }
        ]
      }
    ]
  }
};

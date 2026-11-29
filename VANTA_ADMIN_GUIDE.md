# VANTA SHOP — Admin гарын авлага

## 1. Нэвтрэх
`/admin.html` руу орж admin email OTP-оор нэвтэрнэ. OTP болон account мэдээллээ бусдад өгөхгүй.

## 2. Бараа
**Бараа** хэсгээс нэр, ангилал, үнэ, SALE өмнөх үнэ, бэлэн/захиалгаар, нийт үлдэгдэл, размер тус бүрийн үлдэгдэл, өнгө, зураг, видео, тайлбарыг удирдана. Бэлэн барааны stock захиалга үүсэхэд database trigger-ээр автоматаар хасагдана; цуцлахад буцаан нэмэгдэнэ.

## 3. Захиалга
**Захиалга** хэсгээс төлбөрийг банкны орлоготой тулгаж байж `Төлөгдсөн` болгоно. Төлөв болон payment status-ийг хэрэглэгч өөрөө өөрчлөх боломжгүй.

## 4. Сайтын тохиргоо
Нэр, зарлал, hero текст/зураг, холбоо барих мэдээлэл, хүргэлтийн үнэ, банкны нэр, данс эзэмшигч, IBAN болон төлбөрийн лавлах утсыг эндээс засна.

## 5. Дизайн ба Season Mode
**Base** = үндсэн загвар. **Winter** = цас. **Spring / Summer / Autumn** = улирлын зөөлөн өнгө. Winter-ийг унтраахын тулд Base эсвэл өөр улирал сонгоно. Цасны хэмжээ/хурдыг тусад нь тохируулна.

## 6. ON/OFF функцүүд
Чат, VIP, Recently Viewed, Reviews, Wishlist, Order Tracking, Facebook-ийг Admin-аас асааж/унтраана.

## 7. Marketing
Flash Sale banner-ийг асааж гарчиг, код, дуусах цаг өгнө. Купоны хувийг **Купон** хэсгээс удирдана. Бараа бүр share холбоостой.

## 8. Backup
**Тохиргоо backup** нь site builder/settings JSON татна. **Тохиргоо + каталог JSON** нь бараа, settings, promos, FAQ, VIP rules-ийг татна. Захиалгын тайланг CSV-аар тусад нь татна. Backup файлаа аюулгүй газар хадгал.

## 9. Free plan хяналт
Admin dashboard дахь System Health нь storefront client Supabase-тэй холбогдож байгааг шалгана. Supabase/Netlify-ийн яг quota, bandwidth, build minute, storage хэмжээг тухайн үйлчилгээний dashboard-аас шалгана.

## 10. Аюулгүй ажиллагаа
Publishable key browser дээр харагдах нь хэвийн; хамгаалалтыг RLS + grants хийнэ. Service-role/secret key-г HTML/JS-д хэзээ ч хийхгүй. Admin email OTP account-оо бусдад өгөхгүй.

## 11. Асуудал гарвал
Эхлээд settings backup-аа хадгал. Дараа нь Base season сонгоод browser refresh хийнэ. Бараа/захиалгын өгөгдлийг гараар устгахаас өмнө CSV/JSON backup ав.

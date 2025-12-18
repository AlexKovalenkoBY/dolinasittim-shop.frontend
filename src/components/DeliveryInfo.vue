<template>
  <div class="delivery-info">
    <h2>Информация о доставке</h2>
    <h3>Условия доставки:</h3>
    <ul>
      <li>В случае неблагоприятных погодных условий букет будет доставлен в специальной упаковке.</li>
      <li>Перед отправкой букета с заказчиком будет согласована упаковка, если потребуется её замена.</li>
      <li>Перед отправкой букета заказчику будет выслано фото готового букета.</li>
      <li>По желанию заказчика возможно оформить открытку с его пожеланиями.</li>
      <li>Доставка осуществляется бесплатно в пределах МКАД в течение 4-5 часов.</li>
      <li>Заказ необходимо оформлять заранее по предоплате.</li>
      <li>На момент оформления заказа некоторые цветы могут отсутствовать на складе. В таком случае Вам будут предоставлены альтернативные варианты свежих цветов. Ваш букет останется таким же привлекательным и гармоничным</li>
    </ul>
    <h3>Время доставка:</h3>
    <p>Доставка осуществляется с 10:00 до 20:00 Пн-Пт и с 10:00 до 13:00 Сб.</p>
  </div>
</template>

<script>
export default {
  name: 'DeliveryInfo'
}
</script>

<style scoped>
.delivery-info {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
}

.delivery-info h2 {
  color: #4a7c59;
  margin-bottom: 20px;
  font-family: 'Cormorant Garamond', serif;
}

.delivery-info h3 {
  color: #333;
  margin: 20px 0 10px 0;
}

.delivery-info ul {
  margin-left: 20px;
  margin-bottom: 20px;
}

.delivery-info li {
  margin-bottom: 8px;
  line-height: 1.5;
}
</style>
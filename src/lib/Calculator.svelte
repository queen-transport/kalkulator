<script lang="ts">
  import { cars } from './data/cars'
  import { destinations } from './data/destinations'

  const WHATSAPP_NUMBER = '6282333343634'

  let selectedCarId = $state(cars[0].id)
  let selectedDestinationId = $state(destinations[0].id)
  let days = $state(1)

  let selectedCar = $derived(cars.find((c) => c.id === selectedCarId)!)
  let selectedDestination = $derived(
    destinations.find((d) => d.id === selectedDestinationId)!,
  )

  let baseTotal = $derived(selectedCar.pricePerDay * days)
  let extraTotal = $derived(selectedDestination.extraPerDay * days)
  let grandTotal = $derived(baseTotal + extraTotal)

  function formatRupiah(value: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(value)
  }

  let whatsappUrl = $derived.by(() => {
    const lines = [
      'Halo Queen Transport, saya ingin menyewa mobil dengan detail berikut:',
      '',
      `Armada: ${selectedCar.name} (${selectedCar.seats} Seat)`,
      `Tujuan: ${selectedDestination.name}`,
      `Durasi: ${days} hari`,
      `Estimasi Total: ${formatRupiah(grandTotal)}`,
      '',
      'Mohon info ketersediaan dan konfirmasinya. Terima kasih.',
    ]
    const text = encodeURIComponent(lines.join('\n'))
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
  })
</script>

<div class="calculator">
  <header class="calculator-header">
    <p class="eyebrow">✦ Kalkulator Estimasi Sewa</p>
    <h1>Hitung Tarif <span class="accent">Sewa Mobil</span> Anda</h1>
    <p class="subtitle">
      Pilih armada, tujuan, dan durasi sewa untuk melihat estimasi harga.
    </p>
  </header>

  <div class="layout">
    <section class="form">
      <div class="field">
        <label for="car">Pilih Armada</label>
        <div class="car-grid">
          {#each cars as car (car.id)}
            <button
              type="button"
              class="car-card"
              class:selected={car.id === selectedCarId}
              onclick={() => (selectedCarId = car.id)}
            >
              <img src={car.image} alt={car.name} loading="lazy" />
              <div class="car-card-body">
                <span class="car-name">{car.name}</span>
                <span class="car-meta">{car.seats} Seat · {formatRupiah(car.pricePerDay)}/hari</span>
              </div>
            </button>
          {/each}
        </div>
      </div>

      <div class="field">
        <label for="destination">Tujuan</label>
        <select id="destination" bind:value={selectedDestinationId}>
          {#each destinations as destination (destination.id)}
            <option value={destination.id}>{destination.name}</option>
          {/each}
        </select>
        {#if selectedDestination.note}
          <p class="field-note">⚠ {selectedDestination.note}</p>
        {/if}
      </div>

      <div class="field">
        <label for="days">Jumlah Hari</label>
        <input
          id="days"
          type="number"
          min="1"
          max="30"
          bind:value={days}
        />
      </div>
    </section>

    <aside class="summary">
      <h2>Ringkasan</h2>
      <dl>
        <div class="row">
          <dt>Armada</dt>
          <dd>{selectedCar.name}</dd>
        </div>
        <div class="row">
          <dt>Tujuan</dt>
          <dd>{selectedDestination.name}</dd>
        </div>
        <div class="row">
          <dt>Durasi</dt>
          <dd>{days} hari</dd>
        </div>
        <div class="row">
          <dt>Tarif dasar</dt>
          <dd>{formatRupiah(baseTotal)}</dd>
        </div>
        {#if extraTotal > 0}
          <div class="row">
            <dt>Biaya tujuan</dt>
            <dd>{formatRupiah(extraTotal)}</dd>
          </div>
        {/if}
      </dl>
      <div class="total">
        <span>Estimasi Total</span>
        <strong>{formatRupiah(grandTotal)}</strong>
      </div>
      <a class="whatsapp-button" href={whatsappUrl} target="_blank" rel="noreferrer">
        Pesan via WhatsApp
      </a>
      <p class="disclaimer">
        *Harga sudah termasuk BBM & tol, sudah termasuk driver. Estimasi
        untuk pemakaian dalam kota Surabaya. Tarif luar kota masih estimasi
        awal — hubungi kami untuk info detail terbaru.
      </p>
    </aside>
  </div>
</div>

<style>
  .calculator {
    max-width: 1100px;
    margin: 0 auto;
    padding: 3rem 1.5rem 5rem;
  }

  .calculator-header {
    text-align: center;
    margin-bottom: 2.5rem;
  }

  .eyebrow {
    color: var(--color-cyan);
    letter-spacing: 0.08em;
    font-size: 0.85rem;
    font-weight: 600;
    text-transform: uppercase;
    margin: 0 0 0.75rem;
  }

  h1 {
    font-family: var(--font-heading);
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    margin: 0 0 0.75rem;
    color: var(--color-text);
  }

  .accent {
    background: var(--gradient-brand);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .subtitle {
    color: var(--color-muted);
    margin: 0;
  }

  .layout {
    display: grid;
    grid-template-columns: 1.6fr 1fr;
    gap: 2rem;
    align-items: start;
  }

  @media (max-width: 860px) {
    .layout {
      grid-template-columns: 1fr;
    }
  }

  .form {
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  label {
    font-weight: 600;
    color: var(--color-text);
    font-size: 0.95rem;
  }

  .car-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 0.9rem;
  }

  .car-card {
    all: unset;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    border-radius: 14px;
    overflow: hidden;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    transition: border-color 0.15s ease, transform 0.15s ease;
  }

  .car-card:hover {
    border-color: var(--color-purple-light);
    transform: translateY(-2px);
  }

  .car-card.selected {
    border-color: var(--color-cyan);
    box-shadow: 0 0 0 1px var(--color-cyan);
  }

  .car-card img {
    width: 100%;
    height: 120px;
    object-fit: cover;
    display: block;
  }

  .car-card-body {
    padding: 0.7rem 0.85rem 0.9rem;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .car-name {
    font-weight: 600;
    color: var(--color-text);
    font-size: 0.92rem;
  }

  .car-meta {
    color: var(--color-muted);
    font-size: 0.8rem;
  }

  select,
  input[type='number'] {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 10px;
    padding: 0.7rem 0.9rem;
    color: var(--color-text);
    font-size: 0.95rem;
    font-family: inherit;
  }

  select:focus,
  input:focus {
    outline: none;
    border-color: var(--color-cyan);
  }

  .field-note {
    color: #f0b429;
    font-size: 0.82rem;
    margin: 0;
  }

  .summary {
    position: sticky;
    top: 1.5rem;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 16px;
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .summary h2 {
    font-family: var(--font-heading);
    margin: 0;
    font-size: 1.25rem;
  }

  dl {
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }

  .row {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    font-size: 0.88rem;
  }

  dt {
    color: var(--color-muted);
  }

  dd {
    margin: 0;
    color: var(--color-text);
    text-align: right;
  }

  .total {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    border-top: 1px solid var(--color-border);
    padding-top: 1rem;
  }

  .total span {
    color: var(--color-muted);
    font-size: 0.9rem;
  }

  .total strong {
    font-family: var(--font-heading);
    font-size: 1.4rem;
    background: var(--gradient-brand);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .whatsapp-button {
    display: block;
    text-align: center;
    padding: 0.85rem 1rem;
    border-radius: 999px;
    background: var(--gradient-brand);
    color: #fff;
    font-weight: 600;
    text-decoration: none;
  }

  .whatsapp-button:hover {
    filter: brightness(1.08);
  }

  .disclaimer {
    color: var(--color-muted);
    font-size: 0.75rem;
    line-height: 1.4;
    margin: 0;
  }
</style>

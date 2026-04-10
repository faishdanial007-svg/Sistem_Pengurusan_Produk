describe('Ujian Sistem Pengurusan Produk', () => {

  const url = ''; // ubah ikut link projek kau

  // ✅ 1. Ujian Paparan
  it('Paparan tajuk dan jadual berjaya dimuatkan', () => {
    cy.visit(url);

    // semak tajuk sistem
    cy.contains('Sistem Pengurusan Produk').should('be.visible');

    // semak jadual wujud
    cy.get('table').should('exist');

    // semak header jadual
    cy.contains('Nama Produk').should('exist');
    cy.contains('Kategori').should('exist');
    cy.contains('Harga').should('exist');
  });


  // ✅ 2. Ujian Borang
  it('Tambah produk melalui borang', () => {
    cy.visit(url);

    cy.get('#nama').type('Laptop Gaming');
    cy.get('#kategori').select('Elektronik');
    cy.get('#harga').type('5000');

    cy.get('.add-btn').click();

    // semak data muncul dalam jadual
    cy.contains('Laptop Gaming').should('exist');
    cy.contains('Elektronik').should('exist');
    cy.contains('5000').should('exist');
  });


  // ✅ 3. Ujian Fungsi Hapus
  it('Padam produk dari jadual', () => {
    cy.visit(url);

    // tambah dulu produk
    cy.get('#nama').type('Test Delete');
    cy.get('#kategori').select('Elektronik');
    cy.get('#harga').type('100');

    cy.get('.add-btn').click();

    // pastikan data wujud
    cy.contains('Test Delete').should('exist');

    // tekan butang hapus
    cy.contains('Test Delete')
      .parent()
      .find('.delete-btn')
      .click();

    // semak data dah hilang
    cy.contains('Test Delete').should('not.exist');
  });

});
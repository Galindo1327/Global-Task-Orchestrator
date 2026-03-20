describe('Flujo E2E de creación de tareas', () => {
  it('crea una tarea y la visualiza en la lista', () => {
    // Unique title avoids collisions with backend uniqueness validation.
    const uniqueTitle = `Tarea E2E ${Date.now()}`;
    const description = 'Creada desde Cypress';

    // Spy on API calls to assert frontend-backend communication.
    cy.intercept('GET', '/tasks').as('getTasks');
    cy.intercept('POST', '/tasks').as('createTask');

    // Open app and wait for initial list load.
    cy.visit('/');
    cy.wait('@getTasks');

    // Fill form and submit through the main create button.
    cy.get('[data-cy="task-title-input"]').type(uniqueTitle);
    cy.get('[data-cy="task-description-input"]').type(description);
    cy.get('[data-cy="task-submit-button"]').click();

    // Validate API success and UI rendering after create.
    cy.wait('@createTask').its('response.statusCode').should('eq', 201);
    cy.contains('[data-cy="task-card"]', uniqueTitle).should('be.visible');

    // Reload and verify persistence from DB through API.
    cy.reload();
    cy.wait('@getTasks');
    cy.contains('[data-cy="task-card"]', uniqueTitle).should('be.visible');
  });
});

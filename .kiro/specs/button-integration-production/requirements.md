# Requirements Document

## Introduction

This document specifies the requirements for migrating the production module to use the shared Button component factory. The production module currently uses inline button elements with custom styling scattered across MineralPanel, MonthlyProductionSection, and StageDetailModal components. This migration will replace all inline buttons with instances of the shared Button component, ensuring consistency, maintainability, and adherence to the shared design system.

The shared Button component is a factory-based component that accepts configuration for variants and sizes, handles loading states, supports icons, and manages disabled states automatically.

## Glossary

- **Button_Factory**: The createButton function exported from src/components/Button.tsx that creates configured Button components
- **Production_Module**: The collection of components in src/production/ that display production data
- **Variant**: A named button style configuration (e.g., "primary", "secondary") defining colors and appearance
- **Size**: A named button dimension configuration (e.g., "small", "medium") defining padding and text size
- **Inline_Button**: A native HTML button element with custom className styling defined directly in JSX
- **MineralPanel**: Component displaying month-by-month status for one mineral with View/Report/Show More/Show Less buttons
- **MonthlyProductionSection**: Component displaying monthly production cards with Show More/Show Less pagination buttons
- **StageDetailModal**: Modal showing stage-by-stage breakdown with a commented Validate Quantity button
- **Button_Config**: The configuration object passed to createButton defining baseClassName, variants, sizes, and defaults
- **Visual_Parity**: The requirement that migrated buttons maintain identical visual appearance to current inline buttons

## Requirements

### Requirement 1: Button Factory Configuration

**User Story:** As a developer, I want a production-specific Button component configured with the module's design tokens, so that all buttons in the production module follow consistent styling.

#### Acceptance Criteria

1. THE Production_Module SHALL export a configured Button component created via Button_Factory
2. THE Button_Config SHALL define a "primary" variant matching the green action button style (border-asm-green, text-[#018A38], hover:bg-asm-tint)
3. THE Button_Config SHALL define a "secondary" variant matching the outline style (border border-asm-green text-[#018A38] hover:bg-asm-tint)
4. THE Button_Config SHALL define a "disabled" variant matching the disabled button style (opacity-50 cursor-not-allowed)
5. THE Button_Config SHALL define a "medium" size matching h-9 px-4 styling
6. THE Button_Config SHALL define a "large" size matching h-9 px-6 styling
7. THE Button_Config SHALL set baseClassName to include rounded-md, font-medium, focus:outline-none, focus:ring-2, focus:ring-asm-green, and transition-colors
8. THE Button_Config SHALL set "primary" as the defaultVariant
9. THE Button_Config SHALL set "medium" as the defaultSize

### Requirement 2: MineralPanel Button Migration

**User Story:** As a user viewing mineral production data, I want all buttons to use consistent styling, so that the interface feels cohesive and professional.

#### Acceptance Criteria

1. WHEN rendering a submitted month, THE MineralPanel SHALL render a "View" button using the configured Button component with variant="secondary" and size="medium"
2. WHEN rendering a due month, THE MineralPanel SHALL render a "Report" button using the configured Button component with disabled=true and rightIcon set to ExternalLink
3. WHEN pagination shows Show More is available, THE MineralPanel SHALL render a "Show More" button using the configured Button component with variant="secondary" and size="large"
4. WHEN pagination shows Show Less is available, THE MineralPanel SHALL render a "Show Less" button using the configured Button component with variant="secondary" and size="large"
5. THE MineralPanel SHALL remove all inline button elements with custom className styling
6. FOR ALL migrated buttons, THE visual appearance SHALL match the current inline button styling (Visual_Parity)

### Requirement 3: MonthlyProductionSection Button Migration

**User Story:** As a user viewing monthly production summaries, I want pagination controls to use the shared button component, so that navigation feels consistent across the application.

#### Acceptance Criteria

1. WHEN pagination shows Show More is available, THE MonthlyProductionSection SHALL render a "Show More" button using the configured Button component with variant="secondary" and size="large"
2. WHEN pagination shows Show Less is available, THE MonthlyProductionSection SHALL render a "Show Less" button using the configured Button component with variant="secondary" and size="large"
3. THE MonthlyProductionSection SHALL remove all inline button elements with custom className styling
4. FOR ALL migrated buttons, THE visual appearance SHALL match the current inline button styling (Visual_Parity)

### Requirement 4: StageDetailModal Button Migration

**User Story:** As a data validator, I want to validate production quantities using a clearly styled button, so that I can review stage data efficiently.

#### Acceptance Criteria

1. WHEN onValidateQuantity callback is provided, THE StageDetailModal SHALL render a "Validate Quantity" button for each stage using the configured Button component
2. THE "Validate Quantity" button SHALL use variant="secondary" and size="medium"
3. THE "Validate Quantity" button SHALL span full width (className="w-full")
4. THE StageDetailModal SHALL uncomment the existing Button usage and update it to use the production-specific Button component
5. WHEN onValidateQuantity is called, THE button SHALL pass both the stage index and stage object as parameters

### Requirement 5: Import Management

**User Story:** As a developer, I want production components to import the production-specific Button, so that the dependency structure is clear and maintainable.

#### Acceptance Criteria

1. THE MineralPanel SHALL import the configured Button component from the production module index
2. THE MonthlyProductionSection SHALL import the configured Button component from the production module index
3. THE StageDetailModal SHALL import the configured Button component from the production module index
4. THE production module index SHALL export the configured Button component alongside existing exports
5. THE production module SHALL import createButton from '../components/Button'

### Requirement 6: Behavioral Preservation

**User Story:** As a user interacting with production data, I want all existing button behaviors to work identically after migration, so that my workflow is not disrupted.

#### Acceptance Criteria

1. WHEN a View button is clicked in MineralPanel, THE onView callback SHALL be invoked with the correct ProductionMonth parameter
2. WHEN a Show More button is clicked, THE visible count SHALL increase by RECORDS_PER_PAGE
3. WHEN a Show Less button is clicked, THE visible count SHALL decrease by RECORDS_PER_PAGE
4. WHEN a Validate Quantity button is clicked in StageDetailModal, THE onValidateQuantity callback SHALL be invoked with the correct stageIndex and ProductionStage parameters
5. WHEN a button is disabled, THE button SHALL not respond to click events
6. WHEN a Report button is rendered, THE ExternalLink icon SHALL appear to the right of the text

### Requirement 7: Accessibility Preservation

**User Story:** As a user relying on assistive technology, I want migrated buttons to maintain accessibility features, so that I can interact with production data effectively.

#### Acceptance Criteria

1. FOR ALL migrated buttons, THE button elements SHALL maintain their type="button" attribute
2. WHEN a button is disabled, THE button SHALL have appropriate ARIA attributes indicating disabled state
3. WHEN focus is moved to a button, THE focus ring SHALL be visible (focus:ring-2 focus:ring-asm-green)
4. FOR ALL icon-only buttons or buttons with icons, THE icons SHALL have aria-hidden="true" attribute
5. THE Button component's keyboard navigation SHALL match the behavior of the original inline buttons

### Requirement 8: Type Safety

**User Story:** As a developer, I want TypeScript to catch incorrect button configurations at compile time, so that I can prevent runtime errors.

#### Acceptance Criteria

1. THE configured Button component SHALL enforce valid variant values through TypeScript types
2. THE configured Button component SHALL enforce valid size values through TypeScript types
3. WHEN an invalid variant is passed, THE TypeScript compiler SHALL emit a type error
4. WHEN an invalid size is passed, THE TypeScript compiler SHALL emit a type error
5. THE ButtonProps type SHALL be correctly inferred for the production Button component

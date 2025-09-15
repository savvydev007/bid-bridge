
export const getStyleConfig = (documentStyle: string) => {
  const baseStyles = {
    pageStyle: 'height: calc(11in - 2in); padding: 1in; margin: 0; position: relative; background-color: white;',
    titleStyle: 'font-size: 24pt; font-weight: bold; color: #004aad; margin: 0 0 2rem 0; text-align: center;',
    sectionTitleStyle: 'font-size: 18pt; font-weight: bold; color: #004aad; margin: 0 0 1.5rem 0; text-align: left;',
    subSectionTitleStyle: 'font-size: 14pt; font-weight: bold; color: #004aad; margin: 1.5rem 0 1rem 0; text-align: left;',
    contentStyle: 'margin-bottom: 1rem; font-size: 11pt; line-height: 1.6; text-align: left;',
    tocItemStyle: 'font-size: 11pt; color: #333;',
    tocPageStyle: 'font-size: 11pt; color: #004aad; font-weight: bold;',
    pageNumberStyle: 'position: absolute; bottom: 0.5in; right: 1in; font-size: 10pt; color: #666;'
  };

  switch (documentStyle) {
    case 'elegant':
      return {
        ...baseStyles,
        titleStyle: baseStyles.titleStyle + ' border-bottom: 3px solid #ffd700; padding-bottom: 1rem;',
        sectionTitleStyle: baseStyles.sectionTitleStyle + ' border-bottom: 2px solid #ffd700; padding-bottom: 0.5rem;'
      };
    case 'professional':
      return {
        ...baseStyles,
        sectionTitleStyle: baseStyles.sectionTitleStyle + ' border-left: 6pt solid #004aad; padding-left: 1rem;',
        subSectionTitleStyle: baseStyles.subSectionTitleStyle + ' border-left: 3pt solid #004aad; padding-left: 0.5rem;'
      };
    case 'standard':
      return {
        ...baseStyles,
        titleStyle: baseStyles.titleStyle.replace('#004aad', '#000'),
        sectionTitleStyle: baseStyles.sectionTitleStyle.replace('#004aad', '#000') + ' border-bottom: 1pt solid #333; padding-bottom: 0.5rem;',
        subSectionTitleStyle: baseStyles.subSectionTitleStyle.replace('#004aad', '#000')
      };
    case 'basic':
      return {
        ...baseStyles,
        titleStyle: 'font-size: 16pt; font-weight: bold; color: #000; margin: 0 0 1.5rem 0; text-align: center; text-transform: uppercase;',
        sectionTitleStyle: 'font-size: 14pt; font-weight: bold; color: #000; margin: 0 0 1rem 0; text-align: left; text-transform: uppercase;',
        subSectionTitleStyle: 'font-size: 12pt; font-weight: bold; color: #000; margin: 1rem 0 0.5rem 0; text-align: left;',
        contentStyle: 'margin-bottom: 0.75rem; font-size: 10pt; line-height: 1.4; text-align: left;'
      };
    default:
      return baseStyles;
  }
};

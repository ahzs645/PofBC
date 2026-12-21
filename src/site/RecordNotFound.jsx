import './recordNotFound.css'

/**
 * What a link to a record that is not there shows, in every view. `noun` is what the record would
 * have been ("Poster"). An index puts it above its list; a page of its own passes the way back to
 * the list as `children`.
 */
export const RecordNotFound = ({ noun, children }) => (
  <section className="record-missing" role="status">
    <h2>{noun} not found</h2>
    <p>Nothing here matches this address.{children ? '' : ' The full list is below.'}</p>
    {children && <p>{children}</p>}
  </section>
)
